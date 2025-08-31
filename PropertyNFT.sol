// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/utils/Counters.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract PropertyNFT is ERC721, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIds;

    struct Property {
        string catastralInfo;
        string purchaseHistory;
        string ownerInfo;
        string liens;
        string maintenanceHistory;
    }

    mapping(uint256 => Property) public properties;

    constructor() ERC721("RHomeProperty", "RHP") {}

    function mintProperty(
        address recipient,
        string memory catastralInfo,
        string memory purchaseHistory,
        string memory ownerInfo,
        string memory liens,
        string memory maintenanceHistory
    ) public onlyOwner returns (uint256) {
        _tokenIds.increment();
        uint256 newItemId = _tokenIds.current();
        _mint(recipient, newItemId);
        properties[newItemId] = Property(
            catastralInfo,
            purchaseHistory,
            ownerInfo,
            liens,
            maintenanceHistory
        );
        return newItemId;
    }

    function getProperty(uint256 tokenId) public view returns (Property memory) {
        return properties[tokenId];
    }
}