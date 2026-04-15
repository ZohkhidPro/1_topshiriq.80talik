import Web3 from 'web3';
import abiData from './abi.json';

// DOM Elements
const connectBtn = document.getElementById('connectBtn') as HTMLButtonElement;
const viewBtn = document.getElementById('viewBtn') as HTMLButtonElement;
const sendBtn = document.getElementById('sendBtn') as HTMLButtonElement;
const statusDot = document.getElementById('statusDot') as HTMLElement;
const statusText = document.getElementById('statusText') as HTMLElement;
const contractAddressInput = document.getElementById('contractAddress') as HTMLInputElement;
const gasLimitInput = document.getElementById('gasLimit') as HTMLInputElement;
const gasPriceInput = document.getElementById('gasPrice') as HTMLInputElement;
const viewResult = document.getElementById('viewResult') as HTMLElement;
const txHashDisplay = document.getElementById('txHash') as HTMLElement;
const errorArea = document.getElementById('errorArea') as HTMLElement;
const loader = document.getElementById('loader') as HTMLElement;

let web3: Web3;
let contract: any;
let accounts: string[] = [];

// Error Handling Helper
function showError(message: string) {
    errorArea.textContent = message;
    errorArea.style.display = 'block';
    setTimeout(() => {
        errorArea.style.display = 'none';
    }, 5000);
}

// Update UI on connection
function updateConnectionUI(connected: boolean) {
    if (connected) {
        statusDot.classList.add('connected');
        statusText.textContent = `Connected: ${accounts[0].substring(0, 6)}...${accounts[0].substring(38)}`;
        connectBtn.textContent = 'Wallet Connected';
        connectBtn.disabled = true;
        viewBtn.disabled = false;
        sendBtn.disabled = false;
    } else {
        statusDot.classList.remove('connected');
        statusText.textContent = 'Not Connected';
        connectBtn.disabled = false;
        viewBtn.disabled = true;
        sendBtn.disabled = true;
    }
}

// Connect MetaMask
async function connectWallet() {
    try {
        if (typeof (window as any).ethereum !== 'undefined') {
            web3 = new Web3((window as any).ethereum);
            accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
            
            const networkId = await web3.eth.net.getId();
            console.log('Connected to network ID:', networkId);

            updateConnectionUI(true);
            initContract();
        } else {
            showError('MetaMask is not installed!');
        }
    } catch (error: any) {
        showError(`Connection failed: ${error.message}`);
    }
}

// Initialize Contract Object
function initContract() {
    const address = contractAddressInput.value.trim();
    if (!web3 || !address) return;

    try {
        contract = new web3.eth.Contract(abiData, address);
        console.log('Contract initialized:', contract);
    } catch (error: any) {
        showError(`Invalid contract details: ${error.message}`);
    }
}

// View Function Call
async function handleView() {
    if (!contract) return;
    
    try {
        const result = await contract.methods.getCount().call();
        viewResult.textContent = result.toString();
        console.log('View result:', result);
    } catch (error: any) {
        showError(`View failed: ${error.message}`);
    }
}

// Send Transaction
async function handleSend() {
    if (!contract || !accounts[0]) return;

    const gasLimit = gasLimitInput.value;
    const gasPriceGwei = gasPriceInput.value;
    const gasPriceWei = web3.utils.toWei(gasPriceGwei, 'gwei');

    loader.classList.remove('loading');
    sendBtn.disabled = true;

    try {
        const receipt = await contract.methods.increment().send({
            from: accounts[0],
            gas: gasLimit,
            gasPrice: gasPriceWei
        });
        
        txHashDisplay.textContent = receipt.transactionHash;
        console.log('Transaction success:', receipt);
        
        // Refresh view
        handleView();
    } catch (error: any) {
        showError(`Transaction failed: ${error.message}`);
    } finally {
        loader.classList.add('loading');
        sendBtn.disabled = false;
    }
}

// Listeners
connectBtn.addEventListener('click', connectWallet);
viewBtn.addEventListener('click', handleView);
sendBtn.addEventListener('click', handleSend);
contractAddressInput.addEventListener('change', initContract);
