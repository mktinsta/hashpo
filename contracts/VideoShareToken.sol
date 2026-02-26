// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

/**
 * @title VideoShareToken
 * @dev ERC-20 token representing shares of a video on HASHPO platform
 * 
 * Allocation:
 * - 70% to video creator
 * - 30% to HASHPO platform
 * 
 * All transactions are recorded on Polygon blockchain
 * Trading happens via Uniswap/QuickSwap DEX (not on this contract)
 */
contract VideoShareToken is ERC20, ERC20Burnable, Ownable {
    // Platform wallet that receives 30% allocation
    address public platformWallet;
    
    // Video metadata
    string public videoId;
    address public creatorWallet;
    uint256 public launchDate;
    
    // Events
    event TokensLaunched(
        address indexed creator,
        uint256 creatorAllocation,
        uint256 platformAllocation,
        uint256 launchDate
    );
    
    event PlatformWalletUpdated(address indexed newWallet);

    /**
     * @dev Initialize VideoShareToken
     * @param _videoId Unique video identifier
     * @param _creatorWallet Wallet address of video creator
     * @param _platformWallet Wallet address of HASHPO platform
     * @param _initialSupply Total supply of tokens (in wei)
     * @param _tokenName Name of the token (e.g., "Bitcoin Video Share")
     * @param _tokenSymbol Symbol of the token (e.g., "BVS")
     */
    constructor(
        string memory _videoId,
        address _creatorWallet,
        address _platformWallet,
        uint256 _initialSupply,
        string memory _tokenName,
        string memory _tokenSymbol
    ) ERC20(_tokenName, _tokenSymbol) Ownable(msg.sender) {
        require(_creatorWallet != address(0), "Invalid creator wallet");
        require(_platformWallet != address(0), "Invalid platform wallet");
        require(_initialSupply > 0, "Supply must be greater than 0");

        videoId = _videoId;
        creatorWallet = _creatorWallet;
        platformWallet = _platformWallet;
        launchDate = block.timestamp;

        // Calculate allocations
        uint256 creatorAllocation = (_initialSupply * 70) / 100; // 70%
        uint256 platformAllocation = (_initialSupply * 30) / 100; // 30%

        // Mint tokens to creator and platform
        _mint(_creatorWallet, creatorAllocation);
        _mint(_platformWallet, platformAllocation);

        emit TokensLaunched(
            _creatorWallet,
            creatorAllocation,
            platformAllocation,
            launchDate
        );
    }

    /**
     * @dev Update platform wallet address (only owner)
     * @param _newPlatformWallet New platform wallet address
     */
    function setPlatformWallet(address _newPlatformWallet) external onlyOwner {
        require(_newPlatformWallet != address(0), "Invalid wallet address");
        platformWallet = _newPlatformWallet;
        emit PlatformWalletUpdated(_newPlatformWallet);
    }

    /**
     * @dev Get token metadata
     */
    function getMetadata()
        external
        view
        returns (
            string memory _videoId,
            address _creator,
            address _platform,
            uint256 _launchDate,
            uint256 _totalSupply
        )
    {
        return (videoId, creatorWallet, platformWallet, launchDate, totalSupply());
    }

    /**
     * @dev Get creator allocation percentage
     */
    function getCreatorAllocation() external view returns (uint256) {
        return (balanceOf(creatorWallet) * 100) / totalSupply();
    }

    /**
     * @dev Get platform allocation percentage
     */
    function getPlatformAllocation() external view returns (uint256) {
        return (balanceOf(platformWallet) * 100) / totalSupply();
    }
}
