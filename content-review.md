# Production homepage content review

The comparison uses the original `ebridge-website` source at `78334335700697bcc992c893509b6b75daf9401c` and the published production CMS home, header, and footer responses. The base snapshot was captured on 2026-11-27. The nested content and asset references were retrieved on 2026-11-30.

## Homepage modules

1. **ButtonBelowTextModule** retains “Seamless Cross-Chain Connectivity for a Decentralized Future,” the first decentralized bridge in the aelf ecosystem introduction, and the original bridge artwork. “View Service Status” replaces “Start Bridging.”
2. **FeatureCardModule** retains “Empowering aelf and Enriching Web3” and the three original cards and icons. The cards are Security, High Decentralisation, and Easy Integration. The descriptions explain the project design and omit guarantees about security or integration speed.
3. **InfiniteScrollCarouselModule** retains “Supported Chains” and all five names and logos. The networks are aelf Chain, Ethereum, Binance Smart Chain, Base, and TON. The grid wraps on narrow screens and keeps all five chains visible. Its caption distinguishes project support from the hosted service status.
4. **GraphicTextModule (LeftPicture)** retains “eBridge Working Mechanism,” “Cross-Chain Mechanism,” the original illustration, and the three steps for source-chain locking, oracle verification, and target-chain token release. The technical description uses the present tense.
5. **GraphicTextModule (RightPicture)** retains “Token Pool Liquidity Mechanism,” the original illustration, and the three points on liquidity deposits, protocol fee allocation, and slippage. The description explains protocol behavior without inviting deposits or predicting returns.
6. **PartnersModule** retains all eight partner logos in the ordering used by the original renderer. They are Portkey, Awaken, ETransfer, eForest, Schrödinger, TomorrowDAO, AeFinder, and aelfScan. Schrödinger has no outbound link because the original destination repeatedly failed TLS. Portkey (wallet) and Awaken (DeFi) are presented as brand references. ETransfer links to its discontinuation notice.

## Navigation and footer

- **Help Center** retains the original GitBook Documentation and FAQ links. Support now points to a local explanation and FAQ because continued service of the legacy contact form could not be verified.
- **Audit Report** retains both original Zellic PDF links, for aelf and EVM.
- **Community** retains the original X and Telegram profile links. The footer retains both social icons and links.
- **Legal** retains the original Terms of Service and Privacy Policy links.
- **Open Source** adds links to the eBridge GitHub organization, bridge web application, and aelf, Ethereum, and TON contract repositories. The notice points developers to applicable repository terms and asks them to independently assess dependencies and security before operating a deployment.
- The original header “Launch App” and hero “Start Bridging” destinations now point to the local service status notice. The 404 notice includes a link back to the website.

All 18 published external destinations returned HTTP 200 when checked. The external links are user-initiated navigation. Site content, styles, fonts, and images are served from the static site.
