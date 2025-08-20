import { DataSourceBuilder } from "@subsquid/solana-stream";
import * as tokenProgram from "./abi/token-program";
import { mint } from "./constants";

export const dataSource = new DataSourceBuilder()
	.setPortal("https://portal.sqd.dev/datasets/solana-mainnet")
	.setBlockRange({ from: 317617480 })
	.setFields({
		block: {
			timestamp: true,
		},
		transaction: {
			signatures: true,
      err: true,
		},
		instruction: {
			programId: true,
			accounts: true,
			data: true,
		},
		tokenBalance: {
			preAmount: false,
			postAmount: true,
			preOwner: true,
			postOwner: true,
		},
	})
	.addTokenBalance({
		where: {
			preProgramId: [tokenProgram.programId],
			preMint: [mint],
		},
		include: {
			transaction: true,
			transactionInstructions: true,
		},
	})
	.build();
