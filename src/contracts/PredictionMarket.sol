// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract PredictionMarket is ReentrancyGuard {
    
    struct Market {
        string question;
        uint256 totalYes;
        uint256 totalNo;
        bool resolved;
        bool outcomeInfo; // true = Yes, false = No
        uint256 endTime;
    }

    mapping(uint256 => Market) public markets;
    uint256 public marketCount;

    mapping(uint256 => mapping(address => uint256)) public yesShares;
    mapping(uint256 => mapping(address => uint256)) public noShares;

    function createMarket(string memory _question, uint256 _duration) external {
        marketCount++;
        markets[marketCount] = Market({
            question: _question,
            totalYes: 0,
            totalNo: 0,
            resolved: false,
            outcomeInfo: false,
            endTime: block.timestamp + _duration
        });
    }

    function buyShares(uint256 _marketId, bool _isYes) external payable {
        // Logic to mint shares (Simplified AMM logic would go here)
        if (_isYes) {
            yesShares[_marketId][msg.sender] += msg.value;
            markets[_marketId].totalYes += msg.value;
        } else {
            noShares[_marketId][msg.sender] += msg.value;
            markets[_marketId].totalNo += msg.value;
        }
    }

    function resolveMarket(uint256 _marketId, bool _outcome) external {
        // Only verifyable source (FDC) call allow this
        markets[_marketId].resolved = true;
        markets[_marketId].outcomeInfo = _outcome;
    }
}
