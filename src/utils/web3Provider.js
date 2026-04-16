import Web3 from 'web3';
import ABI from '../contracts/EduCertifyABI.json';

const CONTRACT_ADDRESS = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";

export const connectWallet = async () => {
  if (!window.ethereum) throw new Error('MetaMask topilmadi!');
  const web3 = new Web3(window.ethereum);
  await window.ethereum.request({ method: 'eth_requestAccounts' });
  const accounts = await web3.eth.getAccounts();
  const contract = new web3.eth.Contract(ABI, CONTRACT_ADDRESS);
  return { web3, account: accounts[0], contract };
};
