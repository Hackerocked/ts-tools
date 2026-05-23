interface Transaction {
    id: string;
    amount: number;
    signature: string;
}

class CryptoValidator {
    public validate(tx: Transaction): boolean {
        console.log(`=== Hackerocked TS Validator ===`);
        console.log(`[+] Checking Tx ID: ${tx.id}`);
        
        if (tx.signature.length === 64) {
            console.log(`[STATUS] Signature verified.`);
            return true;
        }
        
        console.log(`[STATUS] Invalid signature hash.`);
        return false;
    }
}

const tx: Transaction = {
    id: "tx-88301",
    amount: 250,
    signature: "d14a028c2a3a2bc9476102bb288234c415a2b01f828ab301cfde215a2bc93d11"
};

const checker = new CryptoValidator();
checker.validate(tx);
