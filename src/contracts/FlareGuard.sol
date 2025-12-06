// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

// Mock interfaces for Flare protocols
interface IFtso {
    function getCurrentPrice(string memory _symbol) external view returns (uint256, uint256, uint256);
}

interface IFdc {
    function verifyTransaction(bytes32 _txHash) external view returns (bool);
}

contract FlareGuard is ReentrancyGuard {
    
    struct Policy {
        address user;
        string flightNumber;
        uint256 premium;
        uint256 coverageAmount;
        uint256 departureTime;
        bool isClaimed;
    }

    mapping(bytes32 => Policy) public policies;

    event PolicyPurchased(bytes32 policyId, address user, string flightNumber);
    event PayoutProcessed(bytes32 policyId, uint256 amount);

    // This would connect to Flare's FDC or FTSO for data
    address public flareDataConnector;

    constructor(address _fdc) {
        flareDataConnector = _fdc;
    }

    function purchaseInsurance(string calldata _flightNumber, uint256 _departureTime) external payable {
        require(msg.value > 0, "Premium required");
        
        // Simple logic: 10x leverage for simplicity
        uint256 coverage = msg.value * 10;
        
        bytes32 policyId = keccak256(abi.encodePacked(msg.sender, _flightNumber, _departureTime));
        
        policies[policyId] = Policy({
            user: msg.sender,
            flightNumber: _flightNumber,
            premium: msg.value,
            coverageAmount: coverage,
            departureTime: _departureTime,
            isClaimed: false
        });

        emit PolicyPurchased(policyId, msg.sender, _flightNumber);
    }

    // In a production app, this would be an attestation request to the FDC
    function claimPayout(bytes32 _policyId, bytes32 _proof) external nonReentrant {
        Policy storage p = policies[_policyId];
        require(!p.isClaimed, "Already claimed");
        require(p.user == msg.sender, "Not policy holder");

        // Verify with FDC (Mock logic)
        // bool isDelayed = IFdc(flareDataConnector).verifyFlightStatus(_proof);
        bool isDelayed = true; // Hardcoded for hackathon demo

        require(isDelayed, "Flight not delayed");

        p.isClaimed = true;
        (bool sent, ) = p.user.call{value: p.coverageAmount}("");
        require(sent, "Ether transfer failed");

        emit PayoutProcessed(_policyId, p.coverageAmount);
    }

    receive() external payable {}
}
