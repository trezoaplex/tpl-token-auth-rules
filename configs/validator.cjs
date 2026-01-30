const path = require("path");

const accountDir = path.join(__dirname, "..", "programs");

function getAccount(accountBinary) {
  return path.join(accountDir, ".bin", accountBinary);
}

module.exports = {
  validator: {
    commitment: "processed",
    accountsCluster: "https://api.mainnet-beta.trezoa.com/",
    programs: [
      {
        label: "Token Auth Rules",
        programId: "auth9SigNpDKz4sJJ1DfCTuZrZNSAgh9sFD3rboVmgg",
        deployPath: getAccount("mpl_token_auth_rules.so"),
      },
    ],
    accounts: [
      {
        label: "Trezoaplex Default RuleSet",
        accountId: "eBJLFYPxJmMGKuFwpDWkzxZeUrad92kZRC5BJLpzyT9",
        deployPath: getAccount("trezoaplex-default-ruleset.bin"),
        executable: false,
      },
    ],
  },
};
