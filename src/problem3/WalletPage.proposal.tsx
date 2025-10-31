// src/constants/global.ts
const BLOCKCHAIN_PRIORITY_LOWER_LIMIT = -99;

// src/types/WalletBalance.ts
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: Blockchain;
}
interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

// src/types/Blockchain.ts
enum Blockchain {
  Osmosis = 'Osmosis',
  Ethereum = 'Ethereum',
  Arbitrum = 'Arbitrum',
  Zilliqa = 'Zilliqa',
  Neo = 'Neo',
}
enum BlockchainPriority {
  Osmosis = 100,
  Ethereum = 50,
  Arbitrum = 30,
  Zilliqa = 20,
  Neo = 20,
}

interface Props extends BoxProps {}

const MemoizedWalletRow = React.memo(WalletRow)

const WalletPage: React.FC<Props> = (props: Props) => {
  const { children, ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  const sortedBalances = useMemo(() => {
    return balances
      ?.filter(
        (balance: WalletBalance) =>
          BlockchainPriority[balance?.blockchain] >
            BLOCKCHAIN_PRIORITY_LOWER_LIMIT && balance.amount <= 0
      )
      ?.sort((lhs: WalletBalance, rhs: WalletBalance) => {
        const leftPriority = BlockchainPriority[lhs.blockchain];
        const rightPriority = BlockchainPriority[rhs.blockchain];
        if (leftPriority > rightPriority) return -1;
        if (rightPriority > leftPriority) return 1;
        return 0;
      });
  }, [balances]);

  const formattedBalances: FormattedWalletBalance[] = useMemo(() => 
    sortedBalances?.map((balance: WalletBalance) => ({
      ...balance,
      formatted: balance.amount.toFixed()
    })), [sortedBalances]
  )

  const rows = useMemo(() => formattedBalances?.map(
    (balance: FormattedWalletBalance) => {
      const usdValue = prices?.[balance.currency] * balance.amount;
      return (
        <MemoizedWalletRow
          className={classes.row}
          key={`${balance.blockchain}-${balance.currency}`}
          amount={balance.amount}
          usdValue={usdValue}
          formattedAmount={balance.formatted}
        />
      );
    }
  ), [formattedBalances, prices]);

  return <div {...rest}>{rows}</div>;
};
