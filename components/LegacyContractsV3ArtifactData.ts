// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { PoolCollectionType1V11__factory } from '../deployments/mainnet/types';
import { ArtifactData } from './ContractBuilder';

/* eslint-disable camelcase */

const LegacyContractsV3ArtifactData: Record<string, ArtifactData> = {
    PoolCollectionType1V11: {
        abi: PoolCollectionType1V11__factory.abi as any,
        bytecode: PoolCollectionType1V11__factory.bytecode
    }
};

/* eslint-enable camelcase */

export default LegacyContractsV3ArtifactData;
