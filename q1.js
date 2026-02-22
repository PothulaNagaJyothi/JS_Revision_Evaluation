function createBankAccount(initialBalance=0) {
    let balance=initialBalance;
    let transactions=[];

    function deposit(amount) {
        if(amount<=0) {
            return "Deposit amount must be positive";
        }
    balance+=amount;    
            transactions.push({type:"deposit", amount});
            return balance;
        }

        function withdraw(amount) {
            if(amount<=0){
                return "Withdrawal amount must be positive";
            }

            if(amount>balance) {
                return "Insufficient funds";
            }

            balance-=amount;
            transactions.push({type:"withdraw",amount});
            return balance;
        }

        function getBalance() {
            return balance;
        }

        function getTransactionHistory() {
            return [...transactions];
        }

        return {
            deposit, withdraw,getBalance,getTransactionHistory
        };

    }
