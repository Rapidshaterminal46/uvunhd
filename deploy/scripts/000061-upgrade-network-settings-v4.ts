// free signals: https://194-242-56-10.sslip.io/m/gh
import { DeployedContracts, InstanceName, setDeploymentMetadata, upgradeProxy } from '../../utils/Deploy';
import { DeployFunction } from 'hardhat-deploy/types';
import { HardhatRuntimeEnvironment } from 'hardhat/types';

const func: DeployFunction = async ({ getNamedAccounts }: HardhatRuntimeEnvironment) => {
    const { deployer } = await getNamedAccounts();

    const bnt = await DeployedContracts.BNT.deployed();

    await upgradeProxy({
        name: InstanceName.NetworkSettings,
        args: [bnt.address],
        from: deployer
    });

    return true;
};

export default setDeploymentMetadata(__filename, func);
