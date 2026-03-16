// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

// Uncomment this line to use console.log
// import "hardhat/console.sol";

contract  Vault {
  address public owner;

  constructor() {
    owner = msg.sender;
  }

  modifier onlyOwner() {
    require(msg.sender == owner, "Not Ownwe"); 
    _;
    
  }

  function deposit() external payable {
    require(msg.value > 0,"Must send ETH");
  }

  function withdraw(uint256 _amount) external onlyOwner {
    require(address(this).balance >= _amount,"Not enouch balance");
    (bool success,  ) =  owner.call{value: _amount}("");
    require(success, "Transfer failed");
  }

  function getBalance() external view returns(uint) {
    return(address(this).balance);
  }
}
