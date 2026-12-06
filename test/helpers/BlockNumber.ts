// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ethers } from 'hardhat';

export const latestBlockNumber = async () => {
    const block = await ethers.provider.getBlock('latest');
    return block.number;
};
