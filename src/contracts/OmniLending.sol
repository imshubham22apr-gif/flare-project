// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract OmniLending is ReentrancyGuard {
    
    struct Loan {
        address borrower;
        uint256 btcAmount; // In satoshis, proven via FDC
        uint256 usdcAmount;
        uint256 timestamp;
        bool isActive;
    }

    mapping(uint256 => Loan) public loans;
    uint256 public loanCount;

    event LoanCreated(uint256 loanId, address borrower, uint256 btcAmount, uint256 usdcAmount);
    event LoanRepaid(uint256 loanId);

    // Mock FDC verification for Hackathon
    function verifyBitcoinCollateral(bytes32 _proof) public pure returns (bool) {
        return true; 
    }

    function createLoan(uint256 _btcAmount, uint256 _usdcRequest) external nonReentrant {
        // Logic: Verify BTC proof -> Mint/Release USDC
        loanCount++;
        loans[loanCount] = Loan({
            borrower: msg.sender,
            btcAmount: _btcAmount,
            usdcAmount: _usdcRequest,
            timestamp: block.timestamp,
            isActive: true
        });

        emit LoanCreated(loanCount, msg.sender, _btcAmount, _usdcRequest);
    }
}
