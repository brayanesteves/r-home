import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, ActivityIndicator } from 'react-native';
import { Slot } from 'expo-router';
import { ethers } from 'ethers';
import { useTailwind } from 'tailwind-rn';
import PropertyNFTABI from './PropertyNFTABI.json'; // ABI from Remix deployment

const RPC_URL = 'https://rpc.alephzero-testnet.gelato.digital';
const CHAIN_ID = BigInt(2039); // Use BigInt for chain ID
const CONTRACT_ADDRESS = '0xYourDeployedContractAddressHere'; // Replace with actual contract address
const MOCK_WALLET = '0x1234567890abcdef1234567890abcdef12345678'; // Define mock wallet address

export default function App() {
  const tailwind = useTailwind();
  const [networkInfo, setNetworkInfo] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const connectToBlockchain = async () => {
      try {
        const provider = new ethers.JsonRpcProvider(RPC_URL);
        const network = await provider.getNetwork();
        // Compare chainId as BigInt
        if (network.chainId !== CHAIN_ID) {
          throw new Error(`Wrong chain ID: expected ${CHAIN_ID}, got ${network.chainId}`);
        }
        setNetworkInfo(`Connected to Aleph Zero Testnet (Chain ID: ${network.chainId})`);

        // Example: Check balance of mock wallet
        const balance = await provider.getBalance(MOCK_WALLET);
        console.log('Mock Wallet Balance:', ethers.formatEther(balance));

        // Example: Interact with PropertyNFT contract
        const contract = new ethers.Contract(CONTRACT_ADDRESS, PropertyNFTABI.abi, provider);
        // Test fetching a property (assuming tokenId 1 exists)
        try {
          const property = await contract.getProperty(1);
          console.log('Sample Property:', property);
        } catch (error) {
          console.warn('No property found for tokenId 1:', error);
        }
      } catch (error) {
        console.error('Blockchain connection error:', error);
        setNetworkInfo('Failed to connect to blockchain');
      } finally {
        setLoading(false);
      }
    };

    connectToBlockchain();
  }, []);

  return (
    <View style={tailwind('flex-1')}>
      <View style={tailwind('p-4 bg-blue-600')}>
        <Text style={tailwind('text-2xl font-bold text-white text-center')}>
          R-Home: Real Estate on Blockchain
        </Text>
      </View>
      {loading ? (
        <ActivityIndicator size="large" style={tailwind('flex-1 justify-center')} />
      ) : (
        <>
          <Text style={tailwind('text-center text-gray-700 p-2')}>
            {networkInfo}
          </Text>
          <Slot />
        </>
      )}
    </View>
  );
}