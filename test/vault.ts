const {ethers} = require("hardhat");
const {loadFixture} = require("@nomicfoundation/hardhat-network-helpers");
const {expect} = require("chai");

describe("Vault", function () {
  async function deployFixture() {
    const [owner, alice] = await ethers.getSigners();

    const Vault = await ethers.getContractFactory("Vault");
    const vault = await Vault.deploy();
  
    return {owner, alice, vault};
  }

  it("Should deposit ETH and update balance", async function() {
    const {vault, owner} = await loadFixture(deployFixture);
    
    const depositAmount = ethers.parseEther("1.0");
    
    await vault.deposit({value: depositAmount});
    
    const balance = await vault.getBalance();
    expect(balance).to.equal(depositAmount);
  });

  it("Should allow owner to withdraw and reject non-owner", async function() {
    const {vault, owner, alice} = await loadFixture(deployFixture);
    
    const depositAmount = ethers.parseEther("2.0");
    await vault.deposit({value: depositAmount});
    
    const withdrawAmount = ethers.parseEther("1.0");
    await vault.withdraw(withdrawAmount);
    
    const balance = await vault.getBalance();
    expect(balance).to.equal(depositAmount - withdrawAmount);
    
    await expect(
      vault.connect(alice).withdraw(withdrawAmount)
    ).to.be.revertedWith("Not Ownwe");
  });
})