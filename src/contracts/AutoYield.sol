// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract AutoYield is ReentrancyGuard {
    
    // Simple Vault logic
    mapping(address => uint256) public balances;
    address public ftsoProvider;

    event Deposited(address user, uint256 amount);
    event Withdrawn(address user, uint256 amount);
    event YieldClaimed(address user, uint256 amount);

    function deposit() external payable {
        balances[msg.sender] += msg.value;
        emit Deposited(msg.sender, msg.value);
    }

    function withdraw(uint256 _amount) external nonReentrant {
        require(balances[msg.sender] >= _amount, "Insufficient funds");
        balances[msg.sender] -= _amount;
        (bool sent, ) = msg.sender.call{value: _amount}("");
        require(sent, "Failed to send");
        emit Withdrawn(msg.sender, _amount);
    }

    // This would be called by a Keeper/Bot "Auto-Pilot"
    function autoCompound() external {
        // Logic to claim rewards from FTSO and re-stake
    }
}
