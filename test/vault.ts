const {ethers} = require("hardhat");
const {loadFixture} = require("@nomicfoundation/hardhat-network-helpers");
const {expect} = require("chai");
const {hre} = require("hardhat");



describe("Vault", function () {

  async function deployFixture() {
    const [owner, alice] = await ethers.getSigners();

    const Vault = await ethers.getContractFactory("Vault");

    const vault = await  Vault.deploy(
      owner
    )
  
    return {owner, alice, vault};
  
  }

  it("Vault: deposits", async function() {
    const {vault} = await loadFixture(deployFixture);
    
    const deposits = await vault.deposit()
  })

  it("Vault: getsBalance()" )
})