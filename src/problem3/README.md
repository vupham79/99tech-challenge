1. Interfaces
a. FormattedWalletBalance can extend the WalletBalance interface as they have overlap fields 'currency' and 'amount' with same data type and FormattedWalletBalance just only have extra field named 'formatted'. So we can combine them.
b. There is missing `blockchain` field in the interface for WalletBalance as I see there are several reads for the blockchain field from balance object with data type WalletBalance.
Proposal:
```
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: Blockchain;
}
interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}
```

2. Props destruction
```
const { children, ...rest } = props;
```.
The children is not used, and the `rest` are not really clear which can lead to wrong property to set to the div component at the end. So better to declare the schema or fields that we need and then put to div, so we can destruct the needed prop.

3. Function getPriority
a. The function has the argument blockchain with datatype any which is anti pattern for typescript, better declare the specific schema or data type for that argument.
Based on the case values we can define the enum type for blockchain field for the ease of maintenance and consistency.
And we can also bring the getPriority function into a constant of mapping object for getting priority based on blockchain enum.
Proposal:
```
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
```
```
// src/constants/global.ts
const BLOCKCHAIN_PRIORITY_LOWER_LIMIT = -99
```
So we can remove the getPriority function and use the enum type for quick mapping and reusable.

4. In this component, the variable formattedBalances is not used so should remove it to reduce memory resource.
BUT looks like it should be used for mapping the rows variable instead as there is formatted value read, then need to use the useMemo with dependency of the sortedBalances array to memoize the value instead of updating on every rerender for the same input.
Proposal:
```
const formattedBalances: FormattedWalletBalance[] = useMemo(() => 
  sortedBalances?.map((balance: WalletBalance) => ({
    ...balance,
    formatted: balance.amount.toFixed()
  })), [sortedBalances]
)
```

5. Inside the useMemo of sortedBalances there are a few issues:
a. `if (lhsPriority > -99) { ... }`, the `lhsPriority` is not found or defined in the file, or maybe it needs to be the `balancePriority` instead.
And the value `-99` to be compared should be a general constant instead so we can reuse and easy to update the value for the whole project in the future, it is better for scaling and maintenance.
```
// WalletPage.tsx
if (balancePriority > BLOCKCHAIN_PRIORITY_LOWER_LIMIT) { ... }
```
b. `if (lhsPriority > -99) { if (balance.amount <= 0) { ... } }` we can combine these checks into one if condition.
And the return true / false we can also remove by using the conditional check.
So the body of filter method is more cleaner after all.
Proposal:
```
.filter((balance: WalletBalance) => getPriority(balance.blockchain) > PRIORITY_THRESHOLD && balance.amount <= 0)
```
c. Use ? operation or similar checking way to avoid reading/looping over undefined value exception.
So before any looping method over the array, or reading the field of an object, we add the ?. such as `balance?.blockchain`
d. The sort callback we don't return value when the left and right are equal, which might not produce any exception but not the right approach while the sort callback expecting for a number value return. We can return 0 so it means there is no change in order for that couple.
So we can update the callback like this:
```
if (leftPriority > rightPriority) return -1;
if (rightPriority > leftPriority) return 1;
return 0;
```
e. Dependency list has the `prices` which is not really affect to the output of the sortedBalances, so putting that prices in the dependency list would cause the sortedBalances to be updated when prices variable updates but the result is always same.
So need to remove the `prices` from the dependencies
Proposal:
```
const sortedBalances = useMemo(() => {
    ...
}, [balances])
```

6. The rows variable with the callback of the map method to return react component, the key of each return is required and must be unique, and should not use the index of the current record for key as if there is new update to the list, the key will be same but the value is different, it will affect to the React DOM reconciliation mechanism confusing and can cause the UI bugs. So can replace the key with something that can be unique to that record like using record ID etc. In this case I will use the combination of blockchain name and currency of the balance record, which could be unique across the list.
Proposal:
```
const rows = formattedBalances?.map(
    (balance: FormattedWalletBalance) => {
        const usdValue = prices[balance.currency] * balance.amount;
        return (
            <WalletRow
                className={classes.row}
                key={`${balance.blockchain}-${balance.currency}`}
                amount={balance.amount}
                usdValue={usdValue}
                formattedAmount={balance.formatted}
            />
        );
    }
)
```
If the formattedBalances is large and you want to avoid it reloads on rerender, can wrap it with useMemo to memoize itself to not update if there is no data related change. And can use React.memo for `WalletRow` component to avoid rerendering the component when the `WalletPage` rerenders. So it could be like this:
```
// WalletRow.tsx
export default React.memo(WalletRow);
```
OR
```
// WalletPage.tsx
const MemoizedWalletRow = React.memo(WalletRow)
```

```
// WalletPage.tsx
const rows = useMemo(() => formattedBalances?.map(
    (balance: FormattedWalletBalance) => {
      const usdValue = prices[balance.currency] * balance.amount;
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
), [sortedBalances, prices]);
```