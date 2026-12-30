# Community Addons

Community addons are independently published. Wealthfolio does not build, host,
audit, endorse, or support them. This directory is a discovery listing: the
package is downloaded from the publisher's own repository and installed with
**Install from File** in Wealthfolio.

Listing requirements and the publisher attestation are in
[POLICIES.md](../POLICIES.md).

| Addon | Publisher | Status | Licence | Runtime | Repo |
| --- | --- | --- | --- | --- | --- |
| Adanos Sentiment | Adanos | active | MIT | SDK 3.6+ | [Repo](https://github.com/adanos-software/wealthfolio-adanos-sentiment) |
| AlphAI News | AlphAI | active | MIT | SDK 3.6+ | [Repo](https://github.com/makeev/alphai-wealthfolio) |
| Asset Amount & Cash Timeline | bryanrvo1511 | pending | MIT | pre-3.6 — rebuild needed | [Repo](https://github.com/bryanrvo/Asset-amount-Cash-Timeline-add-on) |
| Australian Investor Toolkit | bubbletroubles | active | MIT | SDK 3.6+ | [Repo](https://github.com/bubbletroubles/wealthfolio-au-investor-toolkit) |
| Broker Importer | waldonso2 | active | MIT | SDK 3.6+ | [Repo](https://github.com/waldonso2/wealthfolio-importer-addon) |
| CAS Importer (India) | jay-tau | active | AGPL-3.0 | SDK 3.6+ | [Repo](https://github.com/jay-tau/wealthfolio-cas-importer) |
| Contributions Chart | cartmanez | active | MIT | SDK 3.6+ | [Repo](https://github.com/cartmanez/wealthfolio-contributions-chart-addon) |
| CS2 Steam Prices | dsyncerek | active | MIT | SDK 3.6+ | [Repo](https://github.com/dsyncerek/wealthfolio-cs2-steam-prices) |
| DeGiro Importer | shuisman | active | MIT | SDK 3.6+ | [Repo](https://github.com/shuisman/degiro-importer) |
| Dividends Importer | kwaich | pending | MIT | SDK 3.6+ | [Repo](https://github.com/kwaich/dividend-tracker) |
| Wealthfolio Dividend Tracker | ragnarok896209 | pending | none | pre-3.6 — rebuild needed | [Repo](https://github.com/ragnarok-89/Wealthfolio-Dividend-Tracker) |
| Credit Card Benefits Tracker | Jonathan Arehart | active | MIT | SDK 3.6+ | [Repo](https://github.com/jarehart/wealthfolio-card-benefits) |
| 529 Education Tracker | Jonathan Arehart | active | MIT | SDK 3.6+ | [Repo](https://github.com/jarehart/wealthfolio-529-tracker) |
| Gift Cards | Jonathan Arehart | active | MIT | SDK 3.6+ | [Repo](https://github.com/jarehart/wealthfolio-gift-cards) |
| Private Investments Tracker | Jonathan Arehart | active | MIT | SDK 3.6+ | [Repo](https://github.com/jarehart/wealthfolio-private-equity-tracker) |
| Veículos FIPE | Danilo | active | MIT | SDK 3.6+ | [Repo](https://github.com/danilopopeye/wealthfolio-fipe) |
| Hindsight | Malte Schababerle | active | MIT | SDK 3.6+ | [Repo](https://github.com/schabimperle/hindsight) |
| IBKR Sync | Oleksandr Zhukov | active | MIT | SDK 3.6+ | [Repo](https://github.com/AleksandrZhukov/wealthfolio-ibkr-sync) |
| Lunch Money Addon | elson8012 | pending | MIT | pre-3.6 — rebuild needed | [Repo](https://github.com/elson/lunchmoney-addon) |
| Monthly Returns | qsnapper | active | MIT | SDK 3.6+ | [Repo](https://github.com/qsnapper/wealthfolio-monthly-returns-addon) |
| MyInvestor Importer | blastik | active | MIT | SDK 3.6+ | [Repo](https://github.com/blastik/myinvestor-importer-addon) |
| OpenRisk | Yuan Chen | active | Apache-2.0 | SDK 3.6+ | [Repo](https://github.com/chenyuan99/openrisk-wealthfolio) |
| Obligacje skarbowe (Polish Treasury Bonds) | dsyncerek | active | MIT | SDK 3.6+ | [Repo](https://github.com/dsyncerek/wealthfolio-polish-treasury-bonds) |
| Wealthfolio Rebalancer | ibalboteo | pending | none | SDK 3.6+ | [Repo](https://github.com/ibalboteo/wealthfolio-rebalancer) |
| Revolut Importer | Jacco Broere | active | MIT | SDK 3.6+ | [Repo](https://github.com/jaccobroere/wealthfolio-revolut-importer) |
| SimpleFin Sync | Bubbles840 | active | MIT | SDK 3.6+ | [Repo](https://github.com/Bubbles840/wealthfolio-simplefin-addon) |
| SimpleFIN Sync | Christian Mendieta | active | MIT | SDK 3.6+ | [Repo](https://github.com/christancho/simplefin-wealthfolio-addon) |
| Trade Republic Importer | blastik | active | MIT | SDK 3.6+ | [Repo](https://github.com/blastik/trade-republic-importer-addon) |
| Value Averaging Addon | wujoe | pending | MIT | pre-3.6 — rebuild needed | [Repo](https://github.com/WuJoe826/Value-Averaging-Addon) |
| WealthTax | advenacodex | active | MIT | SDK 3.6+ | [Repo](https://github.com/advenacodex/wealth-tax) |
| Skatt (Sweden) | AlexanderBabel | active | MIT | SDK 3.6+ | [Repo](https://github.com/AlexanderBabel/wealthfolio-skatt) |
| Transfer Finder | Mark Rickert | active | MIT | SDK 3.6+ | [Repo](https://github.com/markrickert/wealthfolio-transfer-finder) |
| Wealthsimple Sync | Oleksandr Zhukov | active | MIT | SDK 3.6+ | [Repo](https://github.com/AleksandrZhukov/wealthfolio-wealthsimple-addon) |

Licence and runtime are **derived** from each publisher's repository, not
declared here — see [community/derived.json](derived.json), refreshed with
`pnpm derive:community`.

Only `active` entries appear on
[wealthfolio.app/addons/community](https://wealthfolio.app/addons/community). A
listing cannot become active while its repository has no detectable licence, or
while its manifest does not declare a readable `sdkVersion` of 3.6 or newer —
before that release an addon could reach the network without declaring it, so
its manifest cannot show where data goes.
