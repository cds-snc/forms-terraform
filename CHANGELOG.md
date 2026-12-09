# Changelog

## [3.50.1](https://github.com/cds-snc/forms-terraform/compare/v3.50.0...v3.50.1) (2026-12-09)


### Bug Fixes

* Add filter to pnpm during post build ([#1577](https://github.com/cds-snc/forms-terraform/issues/1577)) ([5f5ab8b](https://github.com/cds-snc/forms-terraform/commit/5f5ab8bcf74b555eb97a413a7e5200cfd376a021))


### Miscellaneous Chores

* add corepack ([#1575](https://github.com/cds-snc/forms-terraform/issues/1575)) ([f6edb21](https://github.com/cds-snc/forms-terraform/commit/f6edb21cb653424dccb0a7cf79a1ba3480dc7ef4))
* Bump build to node 26 ([#1576](https://github.com/cds-snc/forms-terraform/issues/1576)) ([62641e2](https://github.com/cds-snc/forms-terraform/commit/62641e2631b4dc44b27e4d424b76879c0fbf6cc5))
* update pipeline to use pnpm for forms app ([#1573](https://github.com/cds-snc/forms-terraform/issues/1573)) ([7eb7b70](https://github.com/cds-snc/forms-terraform/commit/7eb7b70db619d02c5deb1c0a726a6b4c752d6578))

## [3.50.0](https://github.com/cds-snc/forms-terraform/compare/v3.49.0...v3.50.0) (2026-12-01)


### Features

* add new state machine to invoke overdue-responses-confirmator for each provided form identifiers ([#1568](https://github.com/cds-snc/forms-terraform/issues/1568)) ([9f33b06](https://github.com/cds-snc/forms-terraform/commit/9f33b06f948009598bb03cb7c65ea230b37b3339))


### Miscellaneous Chores

* synced file(s) with cds-snc/site-reliability-engineering ([#1566](https://github.com/cds-snc/forms-terraform/issues/1566)) ([4ef1cc5](https://github.com/cds-snc/forms-terraform/commit/4ef1cc550669e904c2ee869fa525a654b578ff9e))

## [3.49.0](https://github.com/cds-snc/forms-terraform/compare/v3.48.12...v3.49.0) (2026-11-30)


### Features

* introduce overdue responses confirmator lambda ([#1531](https://github.com/cds-snc/forms-terraform/issues/1531)) ([1806552](https://github.com/cds-snc/forms-terraform/commit/180655254dc95ebe48844bfef889e87b2b0c4e66))


### Miscellaneous Chores

* avoid trying to deploy lambda common package as a lambda function during Staging deployment process ([#1564](https://github.com/cds-snc/forms-terraform/issues/1564)) ([e60219a](https://github.com/cds-snc/forms-terraform/commit/e60219a202579380e315cac02246511c0b73b669))
* common package for lambda revamp ([#1521](https://github.com/cds-snc/forms-terraform/issues/1521)) ([af29cf1](https://github.com/cds-snc/forms-terraform/commit/af29cf16cf79e34c20f5e85859d8fd55e2ad8faf))
* **deps:** lock file maintenance ([#1561](https://github.com/cds-snc/forms-terraform/issues/1561)) ([1044269](https://github.com/cds-snc/forms-terraform/commit/1044269114ca742838827230d7a3c7d826562c56))
* **deps:** update all non-major github action dependencies ([#1558](https://github.com/cds-snc/forms-terraform/issues/1558)) ([d5d185d](https://github.com/cds-snc/forms-terraform/commit/d5d185de68db056d66c88350a07a36a372efc3e5))
* increase memory size of notify-slack, form-archiver and reliablilty lambda functions ([#1565](https://github.com/cds-snc/forms-terraform/issues/1565)) ([5509f0e](https://github.com/cds-snc/forms-terraform/commit/5509f0e41f7b372c8dd361c5b018777cb2e8b4a9))
* revert changes to production deployment script ([#1547](https://github.com/cds-snc/forms-terraform/issues/1547)) ([6301376](https://github.com/cds-snc/forms-terraform/commit/6301376c31298c34d09669dd37a17c4ec72a14bb))
* use release version instead of release commit ID as lambda tag value ([#1563](https://github.com/cds-snc/forms-terraform/issues/1563)) ([32bf952](https://github.com/cds-snc/forms-terraform/commit/32bf95297987f6493ef0799c991951995e726196))

## [3.48.12](https://github.com/cds-snc/forms-terraform/compare/v3.48.11...v3.48.12) (2026-11-26)


### Bug Fixes

* remove submission instead of marking it for deletion after 30 days when the associated form is archived (reliability lambda) ([#1557](https://github.com/cds-snc/forms-terraform/issues/1557)) ([53ed3e0](https://github.com/cds-snc/forms-terraform/commit/53ed3e072641b18564b74d71b69093f87de8b943))


### Miscellaneous Chores

* **deps:** update all non-major github action dependencies ([#1552](https://github.com/cds-snc/forms-terraform/issues/1552)) ([46435c5](https://github.com/cds-snc/forms-terraform/commit/46435c51dd8666f22d82a379eca7cd6fcfc3d28e))
* synced file(s) with cds-snc/site-reliability-engineering ([#1556](https://github.com/cds-snc/forms-terraform/issues/1556)) ([8de911c](https://github.com/cds-snc/forms-terraform/commit/8de911cbeb7e782b5621156219c72f4e2fc40f99))
* update Production deployment script to only deploy Cognito, Alarms and Lambdas Terraform modules ([#1545](https://github.com/cds-snc/forms-terraform/issues/1545)) ([cda930f](https://github.com/cds-snc/forms-terraform/commit/cda930fd5c8e414128e33caabf226ef62af2e75c))
* upgrade waf_ip_blocklist module to latest version 14.0.1 ([#1551](https://github.com/cds-snc/forms-terraform/issues/1551)) ([3a5d2e4](https://github.com/cds-snc/forms-terraform/commit/3a5d2e407684a530d4c357ab6bca5f13a039ebb1))

## [3.48.11](https://github.com/cds-snc/forms-terraform/compare/v3.48.10...v3.48.11) (2026-11-19)


### Miscellaneous Chores

* Add sso client id to prod env ([#1538](https://github.com/cds-snc/forms-terraform/issues/1538)) ([61baef6](https://github.com/cds-snc/forms-terraform/commit/61baef65f80d63f8958b13e0fd91783aa18abfa0))
* **deps:** update all non-major github action dependencies ([#1524](https://github.com/cds-snc/forms-terraform/issues/1524)) ([43b66d2](https://github.com/cds-snc/forms-terraform/commit/43b66d204f91febfc8b5a879f5042795da6ba7bc))
* **deps:** update dependency axios to v1.20.0 [security] ([#1539](https://github.com/cds-snc/forms-terraform/issues/1539)) ([b970b90](https://github.com/cds-snc/forms-terraform/commit/b970b9074fed4765e0e8da66bfbe43cc1a4460e1))
* force lambda functions to be built and deployed when shared configuration files are modified ([#1542](https://github.com/cds-snc/forms-terraform/issues/1542)) ([27cc936](https://github.com/cds-snc/forms-terraform/commit/27cc936a6eba9e32869f75e2312bb04ca369ce41))
* force Terraform plan/apply workflows to run when a shared Lambda configuration file changes ([#1549](https://github.com/cds-snc/forms-terraform/issues/1549)) ([d70cab0](https://github.com/cds-snc/forms-terraform/commit/d70cab059041e14a171d522dabd17e61712c64a7))
* lambdas architecture revamp ([#1447](https://github.com/cds-snc/forms-terraform/issues/1447)) ([6e1aba7](https://github.com/cds-snc/forms-terraform/commit/6e1aba70e9bacac8bdf4ad46b53a0fd05e8657b9))
* synced file(s) with cds-snc/site-reliability-engineering ([#1529](https://github.com/cds-snc/forms-terraform/issues/1529)) ([8f4e147](https://github.com/cds-snc/forms-terraform/commit/8f4e147dac0e05d68e1eea2e8d22061dde5ec06e))
* temporary solution to force rebuild load testing lambda on every apply ([#1541](https://github.com/cds-snc/forms-terraform/issues/1541)) ([3c49c58](https://github.com/cds-snc/forms-terraform/commit/3c49c58a001eabb0bb026442e6fdf065545b2b67))
* update Production deployment script to avoid deploying Cognito, Alarms and Lambdas Terraform modules ([#1544](https://github.com/cds-snc/forms-terraform/issues/1544)) ([1bdb1d9](https://github.com/cds-snc/forms-terraform/commit/1bdb1d94b630e671481a9e7309eb2bf3730eed31))
* update Staging infra deployment script to only deploy lambda r… ([#1532](https://github.com/cds-snc/forms-terraform/issues/1532)) ([572ad62](https://github.com/cds-snc/forms-terraform/commit/572ad62cd80ba0beb51c29699998ed75cf4e122b))
* upgrade IDP RDS engine version from 16.11 to 16.13 ([#1540](https://github.com/cds-snc/forms-terraform/issues/1540)) ([1f0e4fc](https://github.com/cds-snc/forms-terraform/commit/1f0e4fc328d56bd4bafa5ec042cf6418d14c004e))

## [3.48.10](https://github.com/cds-snc/forms-terraform/compare/v3.48.9...v3.48.10) (2026-11-03)


### Miscellaneous Chores

* add a pull through cache to private ecr ([#1512](https://github.com/cds-snc/forms-terraform/issues/1512)) ([36ea36f](https://github.com/cds-snc/forms-terraform/commit/36ea36f17985f736e488a032d312c81fdf00e343))
* add new OIDC role for post commit github actions in forms repo ([#1513](https://github.com/cds-snc/forms-terraform/issues/1513)) ([3b80d44](https://github.com/cds-snc/forms-terraform/commit/3b80d44df69ccaa4d56fbae1ada8be0a0d29c197))
* change ElastiCache instance from T2 with T3 ([#1510](https://github.com/cds-snc/forms-terraform/issues/1510)) ([c6a5440](https://github.com/cds-snc/forms-terraform/commit/c6a54406e88b7bd547189c8affc8eb5b9e74b175))
* **deps:** lock file maintenance ([#1508](https://github.com/cds-snc/forms-terraform/issues/1508)) ([b8bd378](https://github.com/cds-snc/forms-terraform/commit/b8bd378f0b0b321e13574842a758518b350b0153))
* **deps:** lock file maintenance ([#1517](https://github.com/cds-snc/forms-terraform/issues/1517)) ([26a91e0](https://github.com/cds-snc/forms-terraform/commit/26a91e0f30a5d291192790edbcc0ce086ec75079))
* **deps:** update all non-major github action dependencies ([#1505](https://github.com/cds-snc/forms-terraform/issues/1505)) ([ee006cc](https://github.com/cds-snc/forms-terraform/commit/ee006cc5daae5347ee610c10ce5acb6d48588ce9))
* **deps:** update all non-major github action dependencies ([#1515](https://github.com/cds-snc/forms-terraform/issues/1515)) ([238c398](https://github.com/cds-snc/forms-terraform/commit/238c398fb30d08a23e05c8cd0d6ec91b10dccf20))
* OIDC roles and ECR pull through cache should only be deployed in Staging ([#1519](https://github.com/cds-snc/forms-terraform/issues/1519)) ([08e90b1](https://github.com/cds-snc/forms-terraform/commit/08e90b153068007b081658ed0f4187d39e69e17d))
* only restrict IDP API access in Production ([#1514](https://github.com/cds-snc/forms-terraform/issues/1514)) ([7c2938e](https://github.com/cds-snc/forms-terraform/commit/7c2938e55532a0d2f3154b4fd275ad9979db6062))
* refine VPC firewall Suricata rules ([#1487](https://github.com/cds-snc/forms-terraform/issues/1487)) ([77a62a7](https://github.com/cds-snc/forms-terraform/commit/77a62a7ebff5e628f9fd1e34e7d7804074e33846))
* synced file(s) with cds-snc/site-reliability-engineering ([#1511](https://github.com/cds-snc/forms-terraform/issues/1511)) ([69882b6](https://github.com/cds-snc/forms-terraform/commit/69882b6bcdb894e61b660b42a21b027984587834))
* synced file(s) with cds-snc/site-reliability-engineering ([#1518](https://github.com/cds-snc/forms-terraform/issues/1518)) ([3a6cfa8](https://github.com/cds-snc/forms-terraform/commit/3a6cfa8413ede7396994b03178f4873fb1841865))
* upgrade RDS engine version from 17.7 to 17.9 ([#1520](https://github.com/cds-snc/forms-terraform/issues/1520)) ([7994d7b](https://github.com/cds-snc/forms-terraform/commit/7994d7b7ca3332b87e4d3464acc9a6a3798a8ae1))

## [3.48.9](https://github.com/cds-snc/forms-terraform/compare/v3.48.8...v3.48.9) (2026-10-22)


### Miscellaneous Chores

* make ReleasePlease include commit "add template versions to superset etl" ([#1503](https://github.com/cds-snc/forms-terraform/issues/1503)) ([fb7c994](https://github.com/cds-snc/forms-terraform/commit/fb7c994c09e6e98e72850f27d3559484064b9fa0))

## [3.48.8](https://github.com/cds-snc/forms-terraform/compare/v3.48.7...v3.48.8) (2026-10-21)


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1485](https://github.com/cds-snc/forms-terraform/issues/1485)) ([b50b258](https://github.com/cds-snc/forms-terraform/commit/b50b258f54ead63c171947ce8b0f92e25ee8e265))
* **deps:** update all non-major github action dependencies ([#1497](https://github.com/cds-snc/forms-terraform/issues/1497)) ([ff28a25](https://github.com/cds-snc/forms-terraform/commit/ff28a25e6933fc990f15404c029f5784bc2483ba))
* synced file(s) with cds-snc/site-reliability-engineering ([#1501](https://github.com/cds-snc/forms-terraform/issues/1501)) ([30961c3](https://github.com/cds-snc/forms-terraform/commit/30961c37bf0e935ece2c7d33992e4a57be0cf804))

## [3.48.7](https://github.com/cds-snc/forms-terraform/compare/v3.48.6...v3.48.7) (2026-10-15)


### Miscellaneous Chores

* add WAF restriction to only give access to the token generation endpoint on the IDP ([#1494](https://github.com/cds-snc/forms-terraform/issues/1494)) ([551d7f5](https://github.com/cds-snc/forms-terraform/commit/551d7f58106bcd89d84f04b4d298b1b19bf23362))
* **deps:** update all non-major github action dependencies ([#1489](https://github.com/cds-snc/forms-terraform/issues/1489)) ([6e6aef7](https://github.com/cds-snc/forms-terraform/commit/6e6aef73bf379a61d243e025fac0be19b65e4a4c))
* disable public org registration in Zitadel ([#1492](https://github.com/cds-snc/forms-terraform/issues/1492)) ([aa4cd04](https://github.com/cds-snc/forms-terraform/commit/aa4cd04f673938600b7c251e36e2fac64d8eadb2))
* synced file(s) with cds-snc/site-reliability-engineering ([#1495](https://github.com/cds-snc/forms-terraform/issues/1495)) ([6174f4e](https://github.com/cds-snc/forms-terraform/commit/6174f4eddaf65f0037a5cc19cbdb09019c951e71))
* update idp waf allowed uri paths ([#1496](https://github.com/cds-snc/forms-terraform/issues/1496)) ([f42289e](https://github.com/cds-snc/forms-terraform/commit/f42289ea3013fd18e2f21cc40cd57a49e76f27d2))

## [3.48.6](https://github.com/cds-snc/forms-terraform/compare/v3.48.5...v3.48.6) (2026-10-06)


### Miscellaneous Chores

* add new set of Suricata rules to start restricting traffic egressing from our VPC ([#1433](https://github.com/cds-snc/forms-terraform/issues/1433)) ([4222f25](https://github.com/cds-snc/forms-terraform/commit/4222f253803a9988127f2c191f66c275c5b65701))
* **deps:** update all non-major github action dependencies ([#1482](https://github.com/cds-snc/forms-terraform/issues/1482)) ([19a8856](https://github.com/cds-snc/forms-terraform/commit/19a885631f05774e604e9e26b817263a18696e66))
* remove cognito VPC endpoint ([#1486](https://github.com/cds-snc/forms-terraform/issues/1486)) ([fe31f05](https://github.com/cds-snc/forms-terraform/commit/fe31f05e994b765d95d5e27f2e0859d7feb8aa22))
* synced file(s) with cds-snc/site-reliability-engineering ([#1488](https://github.com/cds-snc/forms-terraform/issues/1488)) ([10526f7](https://github.com/cds-snc/forms-terraform/commit/10526f7a14462aacd6f067c665da761c87a68532))

## [3.48.5](https://github.com/cds-snc/forms-terraform/compare/v3.48.4...v3.48.5) (2026-09-28)


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1464](https://github.com/cds-snc/forms-terraform/issues/1464)) ([5be0cf5](https://github.com/cds-snc/forms-terraform/commit/5be0cf545e7b85f6fc7adedae4efa072370fdd7f))
* **deps:** update all non-major github action dependencies ([#1469](https://github.com/cds-snc/forms-terraform/issues/1469)) ([8ff1283](https://github.com/cds-snc/forms-terraform/commit/8ff1283f7638384681edd308e830b74f6d00b4c8))
* **deps:** update all non-major github action dependencies ([#1476](https://github.com/cds-snc/forms-terraform/issues/1476)) ([5f331e7](https://github.com/cds-snc/forms-terraform/commit/5f331e7bac39f46e5ed5c45648f5247fbbbe4516))
* enable AWS Shield DDoS protection on the GC Forms load balancer ([#1471](https://github.com/cds-snc/forms-terraform/issues/1471)) ([87775df](https://github.com/cds-snc/forms-terraform/commit/87775dfb9a1204be4dd061f08dda35f4160e2c38))
* grant s3 access to forms ecs task ([#1474](https://github.com/cds-snc/forms-terraform/issues/1474)) ([2a84deb](https://github.com/cds-snc/forms-terraform/commit/2a84debb6dd45ce54946efdc53d7c0ed3c8477a8))
* remove AWS Shield subscription (because it was manually enabled) ([#1472](https://github.com/cds-snc/forms-terraform/issues/1472)) ([58fcf42](https://github.com/cds-snc/forms-terraform/commit/58fcf42db621d22fee4eb82571e0696178cafb6d))
* solve race condition around ECS task definition when deploying app and infra at the same time ([#1475](https://github.com/cds-snc/forms-terraform/issues/1475)) ([288979b](https://github.com/cds-snc/forms-terraform/commit/288979b2d1ddb1480b71edec963f16bda3901434))
* synced file(s) with cds-snc/site-reliability-engineering ([#1467](https://github.com/cds-snc/forms-terraform/issues/1467)) ([7ede259](https://github.com/cds-snc/forms-terraform/commit/7ede2593f712fedfc5dbc611fc9ae5854f43e001))
* synced file(s) with cds-snc/site-reliability-engineering ([#1473](https://github.com/cds-snc/forms-terraform/issues/1473)) ([f0f1365](https://github.com/cds-snc/forms-terraform/commit/f0f136505ec661cc8f407d89e87483203e848aab))
* synced file(s) with cds-snc/site-reliability-engineering ([#1480](https://github.com/cds-snc/forms-terraform/issues/1480)) ([d931db8](https://github.com/cds-snc/forms-terraform/commit/d931db8a7d52d951225980c8dafc6601504d2a4d))

## [3.48.4](https://github.com/cds-snc/forms-terraform/compare/v3.48.3...v3.48.4) (2026-09-15)


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1453](https://github.com/cds-snc/forms-terraform/issues/1453)) ([e798403](https://github.com/cds-snc/forms-terraform/commit/e7984034e9e81cefd8cc8ff178ba673446f5ecf9))
* **deps:** lock file maintenance ([#1458](https://github.com/cds-snc/forms-terraform/issues/1458)) ([d4a95c6](https://github.com/cds-snc/forms-terraform/commit/d4a95c6ae516022f719639d1e79a6e08b902cde7))
* **deps:** update all non-major github action dependencies ([#1452](https://github.com/cds-snc/forms-terraform/issues/1452)) ([d369821](https://github.com/cds-snc/forms-terraform/commit/d369821719cf6340cf8bcce6f7be70c458ae6fbd))
* **deps:** update all non-major github action dependencies ([#1457](https://github.com/cds-snc/forms-terraform/issues/1457)) ([8921176](https://github.com/cds-snc/forms-terraform/commit/892117658f08b4d6edfed4d3786029abc382ae34))
* **deps:** update all non-major github action dependencies ([#1463](https://github.com/cds-snc/forms-terraform/issues/1463)) ([abdf065](https://github.com/cds-snc/forms-terraform/commit/abdf065342658ee6bf40c411de8c4e79df753da3))
* synced file(s) with cds-snc/site-reliability-engineering ([#1445](https://github.com/cds-snc/forms-terraform/issues/1445)) ([ac6b3c9](https://github.com/cds-snc/forms-terraform/commit/ac6b3c98ab33e59c72aea3aa04fc209251beacef))
* synced file(s) with cds-snc/site-reliability-engineering ([#1454](https://github.com/cds-snc/forms-terraform/issues/1454)) ([de91843](https://github.com/cds-snc/forms-terraform/commit/de91843bb3ac2ef487916d23fb8cad507cbf64c7))
* synced file(s) with cds-snc/site-reliability-engineering ([#1459](https://github.com/cds-snc/forms-terraform/issues/1459)) ([74661a0](https://github.com/cds-snc/forms-terraform/commit/74661a0a9e13143250c446ca0624c5da9ff3dbf2))
* synced file(s) with cds-snc/site-reliability-engineering ([#1460](https://github.com/cds-snc/forms-terraform/issues/1460)) ([016ab29](https://github.com/cds-snc/forms-terraform/commit/016ab29a3ce4d8aa1c317e22ffd1fae7552edbc6))
* synced file(s) with cds-snc/site-reliability-engineering ([#1465](https://github.com/cds-snc/forms-terraform/issues/1465)) ([e6acfb9](https://github.com/cds-snc/forms-terraform/commit/e6acfb95b2676c4854c295ec0f0931a2449551dd))

## [3.48.3](https://github.com/cds-snc/forms-terraform/compare/v3.48.2...v3.48.3) (2026-08-24)


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1444](https://github.com/cds-snc/forms-terraform/issues/1444)) ([0522db0](https://github.com/cds-snc/forms-terraform/commit/0522db0afbae676cc001289ed5e8a7d889e3307f))
* **deps:** update all non-major github action dependencies ([#1436](https://github.com/cds-snc/forms-terraform/issues/1436)) ([32ffb18](https://github.com/cds-snc/forms-terraform/commit/32ffb183242bfe153946796db3ecdaa2bd8d3338))
* **deps:** update all non-major github action dependencies ([#1443](https://github.com/cds-snc/forms-terraform/issues/1443)) ([fe21d38](https://github.com/cds-snc/forms-terraform/commit/fe21d386de9f4cc4a2854e0ce428dc71ce33cee4))
* synced file(s) with cds-snc/site-reliability-engineering ([#1438](https://github.com/cds-snc/forms-terraform/issues/1438)) ([d9e398e](https://github.com/cds-snc/forms-terraform/commit/d9e398e7a48be52e469ee94214ca8510eed0eed6))
* tear down Rainbow deployments ([#1411](https://github.com/cds-snc/forms-terraform/issues/1411)) ([b9a7ba9](https://github.com/cds-snc/forms-terraform/commit/b9a7ba9e1d75594230c697a99208f71e9773620c))

## [3.48.2](https://github.com/cds-snc/forms-terraform/compare/v3.48.1...v3.48.2) (2026-08-11)


### Miscellaneous Chores

* rework Slack audit log ([#1431](https://github.com/cds-snc/forms-terraform/issues/1431)) ([9740840](https://github.com/cds-snc/forms-terraform/commit/9740840d4ba5fa9704337ff70079b8e16bc47d1f))

## [3.48.1](https://github.com/cds-snc/forms-terraform/compare/v3.48.0...v3.48.1) (2026-08-11)


### Bug Fixes

* **deps:** update all patch dependencies ([#1420](https://github.com/cds-snc/forms-terraform/issues/1420)) ([b220dca](https://github.com/cds-snc/forms-terraform/commit/b220dca652e237cef721946366db6621f0fb4990))
* Escape markdown links in user input ([#1430](https://github.com/cds-snc/forms-terraform/issues/1430)) ([431bbd5](https://github.com/cds-snc/forms-terraform/commit/431bbd51a0dc64ec370c52c0af3d54bdf372e2e1))


### Miscellaneous Chores

* delete old StatusCreatedAt Vault index ([#1417](https://github.com/cds-snc/forms-terraform/issues/1417)) ([a7358e4](https://github.com/cds-snc/forms-terraform/commit/a7358e4c6f398e2dcac06afbd73c1d8cbe49180f))
* **deps:** lock file maintenance ([#1427](https://github.com/cds-snc/forms-terraform/issues/1427)) ([2e8132e](https://github.com/cds-snc/forms-terraform/commit/2e8132e45290958b8ebfa2813aac1750e5c7b267))
* **deps:** update all non-major github action dependencies ([#1426](https://github.com/cds-snc/forms-terraform/issues/1426)) ([871d52a](https://github.com/cds-snc/forms-terraform/commit/871d52a93f2d907acc8a1cd15f6ec4713a3f252c))
* synced file(s) with cds-snc/site-reliability-engineering ([#1429](https://github.com/cds-snc/forms-terraform/issues/1429)) ([718c7c3](https://github.com/cds-snc/forms-terraform/commit/718c7c3b10946271d6d614f4423ce15947cb1103))

## [3.48.0](https://github.com/cds-snc/forms-terraform/compare/v3.47.2...v3.48.0) (2026-08-04)


### Features

* AddressComplete Secrets ([#1425](https://github.com/cds-snc/forms-terraform/issues/1425)) ([df95a92](https://github.com/cds-snc/forms-terraform/commit/df95a92eb5ccd1ad469ea30f64dd9f91e5b197a7))


### Miscellaneous Chores

* **deps:** update all non-major github action dependencies ([#1422](https://github.com/cds-snc/forms-terraform/issues/1422)) ([13511ae](https://github.com/cds-snc/forms-terraform/commit/13511ae7e96ea2a5d504ed4bb232981b76d7b084))
* synced file(s) with cds-snc/site-reliability-engineering ([#1424](https://github.com/cds-snc/forms-terraform/issues/1424)) ([77b6187](https://github.com/cds-snc/forms-terraform/commit/77b6187ec8f825454e366d9c2316eb65b29f067b))

## [3.47.2](https://github.com/cds-snc/forms-terraform/compare/v3.47.1...v3.47.2) (2026-07-30)


### Miscellaneous Chores

* introduce allowlist to counter blocklist ([#1418](https://github.com/cds-snc/forms-terraform/issues/1418)) ([de5aae4](https://github.com/cds-snc/forms-terraform/commit/de5aae405222279e2d3305cfc4a78bd0784215d0))

## [3.47.1](https://github.com/cds-snc/forms-terraform/compare/v3.47.0...v3.47.1) (2026-07-27)


### Miscellaneous Chores

* allow retrieval of service-worker.js file in firewall ([#1410](https://github.com/cds-snc/forms-terraform/issues/1410)) ([2e01b22](https://github.com/cds-snc/forms-terraform/commit/2e01b22cf1c5e51186d70a887958d1b36fe67fac))
* **deps:** lock file maintenance ([#1407](https://github.com/cds-snc/forms-terraform/issues/1407)) ([efbc3cc](https://github.com/cds-snc/forms-terraform/commit/efbc3cc5f291954ed5cba8710702ef8a525fcc17))
* **deps:** lock file maintenance ([#1415](https://github.com/cds-snc/forms-terraform/issues/1415)) ([03f2ac9](https://github.com/cds-snc/forms-terraform/commit/03f2ac9b0a4742a3d806c819a8695d6d1e8362ea))
* **deps:** update all non-major github action dependencies ([#1406](https://github.com/cds-snc/forms-terraform/issues/1406)) ([c935d77](https://github.com/cds-snc/forms-terraform/commit/c935d77b5ffb3ccbbf14e5d3597e08a55d70a26b))
* **deps:** update all non-major github action dependencies ([#1414](https://github.com/cds-snc/forms-terraform/issues/1414)) ([5b5a017](https://github.com/cds-snc/forms-terraform/commit/5b5a017962f4c382111c5c6f43213a1a2d5ce4b3))
* synced file(s) with cds-snc/site-reliability-engineering ([#1409](https://github.com/cds-snc/forms-terraform/issues/1409)) ([4ca36fd](https://github.com/cds-snc/forms-terraform/commit/4ca36fd36198fc9000601093944ad2de2bdf9dcf))
* synced file(s) with cds-snc/site-reliability-engineering ([#1416](https://github.com/cds-snc/forms-terraform/issues/1416)) ([23168a1](https://github.com/cds-snc/forms-terraform/commit/23168a1df70b80fbf6922935bf9483ab5f6d7867))

## [3.47.0](https://github.com/cds-snc/forms-terraform/compare/v3.46.1...v3.47.0) (2026-07-20)


### Features

* deploy new Vault index to Production ([#1403](https://github.com/cds-snc/forms-terraform/issues/1403)) ([74e7387](https://github.com/cds-snc/forms-terraform/commit/74e73879ea779e7adf30c6ad90d49d10ccae210d))


### Bug Fixes

* handle archived forms in Nagware lambda ([#1402](https://github.com/cds-snc/forms-terraform/issues/1402)) ([f456876](https://github.com/cds-snc/forms-terraform/commit/f4568762b72f0b3d41ee395ad36f32ea0063232e))
* handle recently deleted form when processing submissions ([#1400](https://github.com/cds-snc/forms-terraform/issues/1400)) ([a7808d6](https://github.com/cds-snc/forms-terraform/commit/a7808d6256dc6c2cb3c21777bf1bd1373cb7116d))


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1396](https://github.com/cds-snc/forms-terraform/issues/1396)) ([17d94bf](https://github.com/cds-snc/forms-terraform/commit/17d94bf907c41e4cb7bcda77365d8efd1afd067d))

## [3.46.1](https://github.com/cds-snc/forms-terraform/compare/v3.46.0...v3.46.1) (2026-07-13)


### Miscellaneous Chores

* add missing lifecycle block about image_uri in Notification lambda configuration ([#1399](https://github.com/cds-snc/forms-terraform/issues/1399)) ([375d4ad](https://github.com/cds-snc/forms-terraform/commit/375d4ad56a65751fda1a7267f2a0875abd28cade))
* **deps:** update all non-major github action dependencies ([#1395](https://github.com/cds-snc/forms-terraform/issues/1395)) ([45da42f](https://github.com/cds-snc/forms-terraform/commit/45da42f6cb0c254ba1d5f0c8181ce6fda18b4a86))
* enable Terraform S3 native-state locking ([#1391](https://github.com/cds-snc/forms-terraform/issues/1391)) ([7c19b83](https://github.com/cds-snc/forms-terraform/commit/7c19b8383cd08e25841862c6fde4438da39aa3c3))
* synced file(s) with cds-snc/site-reliability-engineering ([#1398](https://github.com/cds-snc/forms-terraform/issues/1398)) ([0b2850f](https://github.com/cds-snc/forms-terraform/commit/0b2850febdb4fc330a8af07eb45498d1c36bb676))

## [3.46.0](https://github.com/cds-snc/forms-terraform/compare/v3.45.0...v3.46.0) (2026-07-09)


### Features

* notification v3 ([#1137](https://github.com/cds-snc/forms-terraform/issues/1137)) ([4599a0c](https://github.com/cds-snc/forms-terraform/commit/4599a0c0a7c2c93dde9608b9319c3a3a0f4548d5))


### Bug Fixes

* **deps:** update all patch dependencies ([#1382](https://github.com/cds-snc/forms-terraform/issues/1382)) ([8013397](https://github.com/cds-snc/forms-terraform/commit/80133976e372c9108cde2b3efcaff8d51a916a66))
* improve file validation logic to handle files where either name or extension is missing ([#1392](https://github.com/cds-snc/forms-terraform/issues/1392)) ([d07bc5c](https://github.com/cds-snc/forms-terraform/commit/d07bc5c761b11c555f5a577c1afa7573ad781dd4))


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1385](https://github.com/cds-snc/forms-terraform/issues/1385)) ([19e75a7](https://github.com/cds-snc/forms-terraform/commit/19e75a7553b1fc111beaf1b4bad017d075a1fa0d))
* **deps:** update all minor dependencies ([#1383](https://github.com/cds-snc/forms-terraform/issues/1383)) ([5b65cee](https://github.com/cds-snc/forms-terraform/commit/5b65ceea0e6be43b99ddfac919df19ac7bd70d20))
* **deps:** update all non-major github action dependencies ([#1387](https://github.com/cds-snc/forms-terraform/issues/1387)) ([eb2fa24](https://github.com/cds-snc/forms-terraform/commit/eb2fa24b1bba283d3eea70799ac3b2353bd4d784))
* remove unused environment variable in Notification lambda ([#1390](https://github.com/cds-snc/forms-terraform/issues/1390)) ([807c92c](https://github.com/cds-snc/forms-terraform/commit/807c92c707df80c41f59427f1b8f0e15b10025a8))
* synced file(s) with cds-snc/site-reliability-engineering ([#1389](https://github.com/cds-snc/forms-terraform/issues/1389)) ([910bfda](https://github.com/cds-snc/forms-terraform/commit/910bfda26f3bc5c8ff3c398a9dc4d970e2301f83))

## [3.45.0](https://github.com/cds-snc/forms-terraform/compare/v3.44.0...v3.45.0) (2026-06-29)


### Features

* adds version number ([#1358](https://github.com/cds-snc/forms-terraform/issues/1358)) ([36d2831](https://github.com/cds-snc/forms-terraform/commit/36d283150ab62ee4511fa92475936c30a16d63bf))


### Bug Fixes

* remove unused attributes from table declarations ([#1379](https://github.com/cds-snc/forms-terraform/issues/1379)) ([b63bb6f](https://github.com/cds-snc/forms-terraform/commit/b63bb6f38777683fd5f44e01b37b4b92fea45adb))


### Miscellaneous Chores

* add formId to Md5 checksum error message ([#1381](https://github.com/cds-snc/forms-terraform/issues/1381)) ([7707f9a](https://github.com/cds-snc/forms-terraform/commit/7707f9ab5655cfc9008731037df5f573dc0fa951))
* delete unnecessary DynamoDB Terraform imports ([#1375](https://github.com/cds-snc/forms-terraform/issues/1375)) ([80bd01d](https://github.com/cds-snc/forms-terraform/commit/80bd01d10c6d4b03d4ea70013c242f4ea669501d))
* **deps:** update all non-major github action dependencies ([#1377](https://github.com/cds-snc/forms-terraform/issues/1377)) ([efc0af7](https://github.com/cds-snc/forms-terraform/commit/efc0af793fd77b1e40aa928bdd20cae51596b125))
* **deps:** update all non-major github action dependencies ([#1384](https://github.com/cds-snc/forms-terraform/issues/1384)) ([f432582](https://github.com/cds-snc/forms-terraform/commit/f4325823c174fa8d1c8a8c0bfa47c57c8c92fff6))
* synced file(s) with cds-snc/site-reliability-engineering ([#1380](https://github.com/cds-snc/forms-terraform/issues/1380)) ([55e095d](https://github.com/cds-snc/forms-terraform/commit/55e095dd81570fb34c9cd7f3d9753a78224639bf))
* synced file(s) with cds-snc/site-reliability-engineering ([#1386](https://github.com/cds-snc/forms-terraform/issues/1386)) ([b87c622](https://github.com/cds-snc/forms-terraform/commit/b87c6224809a942d4fbd3f002e22cdf55ed8b663))

## [3.44.0](https://github.com/cds-snc/forms-terraform/compare/v3.43.13...v3.44.0) (2026-06-18)


### Features

* add new StatusCreatedAt_v2 GSI on Vault table ([#1365](https://github.com/cds-snc/forms-terraform/issues/1365)) ([e6599dd](https://github.com/cds-snc/forms-terraform/commit/e6599dd34721eea1181d2d8f1b721168e3abdf9b))


### Miscellaneous Chores

* **deps:** update all non-major github action dependencies ([#1368](https://github.com/cds-snc/forms-terraform/issues/1368)) ([55e5869](https://github.com/cds-snc/forms-terraform/commit/55e5869bdb444a0d649ebf8822e67bb4da54331c))
* disable new StatusCreatedAt_v2 GSI in Production (only) ([#1374](https://github.com/cds-snc/forms-terraform/issues/1374)) ([c1f0fa9](https://github.com/cds-snc/forms-terraform/commit/c1f0fa9357aee7225a9ddc5e87760a4adebeded1))
* enable Terragrunt cache to save on disk space while running Github workflows ([#1372](https://github.com/cds-snc/forms-terraform/issues/1372)) ([aab689c](https://github.com/cds-snc/forms-terraform/commit/aab689c6b020d26d45741e9ebc57298625444f57))
* remove temporary Terraform import to handle state drift between Staging and Production ([#1373](https://github.com/cds-snc/forms-terraform/issues/1373)) ([b5ed7e3](https://github.com/cds-snc/forms-terraform/commit/b5ed7e3f56cd2c023a50f56571ee45c24fd6559c))
* synced file(s) with cds-snc/site-reliability-engineering ([#1371](https://github.com/cds-snc/forms-terraform/issues/1371)) ([fee300b](https://github.com/cds-snc/forms-terraform/commit/fee300beefc255ef66bf7f39ca36a5428e1cc348))
* upgrade @gcforms/database package to version 1.1.1 ([#1367](https://github.com/cds-snc/forms-terraform/issues/1367)) ([ce92644](https://github.com/cds-snc/forms-terraform/commit/ce92644638d59fddaf974adbc980bd55cf309eca))
* upgrade Terrraform (1.15.6) ; Terragrunt (1.0.8) ; Hashicorp AWS provider (6.50.0) ([#1370](https://github.com/cds-snc/forms-terraform/issues/1370)) ([aca86d2](https://github.com/cds-snc/forms-terraform/commit/aca86d21b7a6df17408ed18ec69c11ca7dd264f4))

## [3.43.13](https://github.com/cds-snc/forms-terraform/compare/v3.43.12...v3.43.13) (2026-06-10)


### Miscellaneous Chores

* add SSC Cloud Business Requirement tags ([#1362](https://github.com/cds-snc/forms-terraform/issues/1362)) ([5e27579](https://github.com/cds-snc/forms-terraform/commit/5e27579a2ab097c928a2af7e517f20f86c8be1b0))
* **deps:** lock file maintenance ([#1357](https://github.com/cds-snc/forms-terraform/issues/1357)) ([b82e083](https://github.com/cds-snc/forms-terraform/commit/b82e083cfc8dfe5dc4a731258debeaca30415d88))
* **deps:** update all non-major github action dependencies ([#1356](https://github.com/cds-snc/forms-terraform/issues/1356)) ([a5cacc0](https://github.com/cds-snc/forms-terraform/commit/a5cacc05039314422333cfbf8032a97427c4e222))
* synced file(s) with cds-snc/site-reliability-engineering ([#1361](https://github.com/cds-snc/forms-terraform/issues/1361)) ([efbf9ff](https://github.com/cds-snc/forms-terraform/commit/efbf9ff23f5ef13477c0cb511e9d3c26955052fa))

## [3.43.12](https://github.com/cds-snc/forms-terraform/compare/v3.43.11...v3.43.12) (2026-06-08)


### Bug Fixes

* rework source path encoding when copying file between S3 buckets ([#1359](https://github.com/cds-snc/forms-terraform/issues/1359)) ([53765f9](https://github.com/cds-snc/forms-terraform/commit/53765f9b128ef6842d76bb6257759275d1bef019))


### Miscellaneous Chores

* add HTTP 429 to WAF IP Blocklist skip list ([#1354](https://github.com/cds-snc/forms-terraform/issues/1354)) ([5fd6e87](https://github.com/cds-snc/forms-terraform/commit/5fd6e87a5f56a85b6434bf034e68c6d11fefa527))
* **deps:** lock file maintenance ([#1337](https://github.com/cds-snc/forms-terraform/issues/1337)) ([15c48a3](https://github.com/cds-snc/forms-terraform/commit/15c48a313d79292ca435ff02091c0a0911215956))
* **deps:** update all non-major github action dependencies ([#1348](https://github.com/cds-snc/forms-terraform/issues/1348)) ([2e37aa9](https://github.com/cds-snc/forms-terraform/commit/2e37aa90f5247f2f79a71dbebdf786d4c2b4afae))
* revisit AWS CodePipeline Github trigger for APP and API services to ignore changes on some files/folders ([#1353](https://github.com/cds-snc/forms-terraform/issues/1353)) ([8af1cc5](https://github.com/cds-snc/forms-terraform/commit/8af1cc5d4087867810513382d9bcc0574caa5ee0))
* synced file(s) with cds-snc/site-reliability-engineering ([#1352](https://github.com/cds-snc/forms-terraform/issues/1352)) ([932be87](https://github.com/cds-snc/forms-terraform/commit/932be870880537d0f33f28e026b6df93a0a9f079))

## [3.43.11](https://github.com/cds-snc/forms-terraform/compare/v3.43.10...v3.43.11) (2026-06-01)


### Miscellaneous Chores

* **deps:** update all non-major github action dependencies ([#1341](https://github.com/cds-snc/forms-terraform/issues/1341)) ([d2fc7bc](https://github.com/cds-snc/forms-terraform/commit/d2fc7bc23eaa52093189d9318e89b1f65f114fff))
* implement AWS CodePipeline for GC Forms API deployment ([#1333](https://github.com/cds-snc/forms-terraform/issues/1333)) ([f79416e](https://github.com/cds-snc/forms-terraform/commit/f79416ec716b4ac71cc7302727030e04bba11238))
* remove legacy code deploy IAM role ([#1347](https://github.com/cds-snc/forms-terraform/issues/1347)) ([2a620f0](https://github.com/cds-snc/forms-terraform/commit/2a620f0daeacd2f642a83211570f52bc1792fc40))
* remove unused access to S3 for the GC Forms App service ([#1345](https://github.com/cds-snc/forms-terraform/issues/1345)) ([b70822f](https://github.com/cds-snc/forms-terraform/commit/b70822fa45e9ad7c2bcae1de67c632bbf3adba3a))
* remove unused terragrunt input (forgot to remove it in previous commit) ([#1346](https://github.com/cds-snc/forms-terraform/issues/1346)) ([24118fd](https://github.com/cds-snc/forms-terraform/commit/24118fde72c980770fb65404f171e952f271259d))
* synced file(s) with cds-snc/site-reliability-engineering ([#1344](https://github.com/cds-snc/forms-terraform/issues/1344)) ([9904147](https://github.com/cds-snc/forms-terraform/commit/990414783aa7ce9802dfed6341a3f574d286b532))
* upgrade WAF IP Blocklist to version 11.3.1 ([#1349](https://github.com/cds-snc/forms-terraform/issues/1349)) ([1d1badf](https://github.com/cds-snc/forms-terraform/commit/1d1badf66d238c7397b432d85d7bf6a7e29ace19))

## [3.43.10](https://github.com/cds-snc/forms-terraform/compare/v3.43.9...v3.43.10) (2026-05-25)


### Miscellaneous Chores

* delete legacy server-database-url secret ([#1312](https://github.com/cds-snc/forms-terraform/issues/1312)) ([d95703e](https://github.com/cds-snc/forms-terraform/commit/d95703ea0c2992fe9e9100eea8226f5751d18896))
* delete old Prisma migration solution ([#1303](https://github.com/cds-snc/forms-terraform/issues/1303)) ([a33b93e](https://github.com/cds-snc/forms-terraform/commit/a33b93ea356457787f1283565ba17ce5737cdb22))
* **deps:** update all non-major github action dependencies ([#1336](https://github.com/cds-snc/forms-terraform/issues/1336)) ([9e896b8](https://github.com/cds-snc/forms-terraform/commit/9e896b8ffaf3190a4f70dd814975ae28c953b428))
* set ECS platform version to 1.4.0 to prepare for the switch to AWS CodeDeploy ([#1340](https://github.com/cds-snc/forms-terraform/issues/1340)) ([6c9c33b](https://github.com/cds-snc/forms-terraform/commit/6c9c33ba60022659506680e1731f5fcaf20dc6ad))
* synced file(s) with cds-snc/site-reliability-engineering ([#1339](https://github.com/cds-snc/forms-terraform/issues/1339)) ([06e2c5d](https://github.com/cds-snc/forms-terraform/commit/06e2c5debdb3c6aa00afe101a728be1333b92b65))
* synced file(s) with cds-snc/site-reliability-engineering ([#1342](https://github.com/cds-snc/forms-terraform/issues/1342)) ([193f7e3](https://github.com/cds-snc/forms-terraform/commit/193f7e325b3a8deca25e363dcb73a94c6ea85d4d))

## [3.43.9](https://github.com/cds-snc/forms-terraform/compare/v3.43.8...v3.43.9) (2026-05-14)


### Bug Fixes

* **deps:** update dependency uuid to v13 [security] ([#1310](https://github.com/cds-snc/forms-terraform/issues/1310)) ([6ac3355](https://github.com/cds-snc/forms-terraform/commit/6ac3355693c01dbbceeec1fa5ef23bc251ab448c))
* network firewall logging configuration should be specified in the same Terraform resource ([#1332](https://github.com/cds-snc/forms-terraform/issues/1332)) ([6976ab4](https://github.com/cds-snc/forms-terraform/commit/6976ab461e190b0393a1957a238f1004524d9430))
* set log type to FLOW instead of ALERT for the forms flow log group ([#1331](https://github.com/cds-snc/forms-terraform/issues/1331)) ([1399235](https://github.com/cds-snc/forms-terraform/commit/139923526063ffa43e1e6c0751964a49623a2823))


### Miscellaneous Chores

* add new database connection URL as env var for the API service ([#1311](https://github.com/cds-snc/forms-terraform/issues/1311)) ([0e9873d](https://github.com/cds-snc/forms-terraform/commit/0e9873d1fb43aa64c76be89765975c0214dcceb4))
* delete legacy IDP user portal ([#1324](https://github.com/cds-snc/forms-terraform/issues/1324)) ([63a128d](https://github.com/cds-snc/forms-terraform/commit/63a128dc4076a07a9c128284648e5b4402ff2f8a))
* **deps:** lock file maintenance ([#1315](https://github.com/cds-snc/forms-terraform/issues/1315)) ([e14a7a8](https://github.com/cds-snc/forms-terraform/commit/e14a7a801b98f0752c3af5a609a3390c4b087fd4))
* **deps:** update all non-major github action dependencies ([#1314](https://github.com/cds-snc/forms-terraform/issues/1314)) ([08bd841](https://github.com/cds-snc/forms-terraform/commit/08bd84125bd423f20ea6a7518d356a4f0a346d8a))
* **deps:** update all patch dependencies ([#1313](https://github.com/cds-snc/forms-terraform/issues/1313)) ([6e8cef9](https://github.com/cds-snc/forms-terraform/commit/6e8cef978c5eba31105e52ca0b56943d99b02249))
* **deps:** update dependency axios to v1.15.2 [security] ([#1322](https://github.com/cds-snc/forms-terraform/issues/1322)) ([1186bf2](https://github.com/cds-snc/forms-terraform/commit/1186bf2077f65c3f1e34c25b079e682c578c0218))
* replace PostgresConnector with Prisma through new @gcforms/database package ([#1308](https://github.com/cds-snc/forms-terraform/issues/1308)) ([9617402](https://github.com/cds-snc/forms-terraform/commit/96174024a78049551bf219fe70279c04a849a8ae))
* synced file(s) with cds-snc/site-reliability-engineering ([#1328](https://github.com/cds-snc/forms-terraform/issues/1328)) ([b22db42](https://github.com/cds-snc/forms-terraform/commit/b22db42922c29455042475fffe5dd658117198ae))
* ugprade Aurora ProtgreSQL engine version to 16.11 to match what is now running in Staging and Production ([#1327](https://github.com/cds-snc/forms-terraform/issues/1327)) ([616abcd](https://github.com/cds-snc/forms-terraform/commit/616abcdef2b7c9fb186e917e8b56142157a02b35))
* update Staging apply Github workflow to force deploy all Lambda functions on manual trigger ([#1330](https://github.com/cds-snc/forms-terraform/issues/1330)) ([b48741a](https://github.com/cds-snc/forms-terraform/commit/b48741a67ee0671e26cc3b18f6bc62e16b67fc06))
* upgrade WAF IP Blocklist module to version 11.2.3 ([#1334](https://github.com/cds-snc/forms-terraform/issues/1334)) ([8b95bbb](https://github.com/cds-snc/forms-terraform/commit/8b95bbbffdb19e34165f70a199ab2f9e143cfd04))

## [3.43.8](https://github.com/cds-snc/forms-terraform/compare/v3.43.7...v3.43.8) (2026-05-06)


### Miscellaneous Chores

* upgrade WAF IP Blocklist and Athena access logs modules to version 11.2.2 ([#1323](https://github.com/cds-snc/forms-terraform/issues/1323)) ([b335603](https://github.com/cds-snc/forms-terraform/commit/b33560347ee249eed694b35baa5dcb4b499c3216))

## [3.43.7](https://github.com/cds-snc/forms-terraform/compare/v3.43.6...v3.43.7) (2026-05-04)


### Bug Fixes

* update database output parameters ([#1321](https://github.com/cds-snc/forms-terraform/issues/1321)) ([904432d](https://github.com/cds-snc/forms-terraform/commit/904432db83b93d7dc312da979d051c79c08906b3))


### Miscellaneous Chores

* fix business hours logic in NotifySlack lambda ([#1319](https://github.com/cds-snc/forms-terraform/issues/1319)) ([b55179f](https://github.com/cds-snc/forms-terraform/commit/b55179fbb8a3d8e2d4e589fad5dcc8cd760caf1a))
* Remove rds ssl configuration ([#1318](https://github.com/cds-snc/forms-terraform/issues/1318)) ([95bf78b](https://github.com/cds-snc/forms-terraform/commit/95bf78b2924c53135ea36153b39e89a4a769eaf0))

## [3.43.6](https://github.com/cds-snc/forms-terraform/compare/v3.43.5...v3.43.6) (2026-04-27)


### Miscellaneous Chores

* add db:generate command to AWS CodeBuild for the GC Forms web app ([#1316](https://github.com/cds-snc/forms-terraform/issues/1316)) ([0514ef0](https://github.com/cds-snc/forms-terraform/commit/0514ef05b912cd7945dc5e249738ae4b34cb7d33))
* update AWS CodeBuild to leverage new GC Forms database (Prisma) package ([#1293](https://github.com/cds-snc/forms-terraform/issues/1293)) ([4e4e940](https://github.com/cds-snc/forms-terraform/commit/4e4e940908a587b37cc0f8fef2aedb1058784025))

## [3.43.5](https://github.com/cds-snc/forms-terraform/compare/v3.43.4...v3.43.5) (2026-04-22)


### Bug Fixes

* Add flow log ([#1297](https://github.com/cds-snc/forms-terraform/issues/1297)) ([00367ac](https://github.com/cds-snc/forms-terraform/commit/00367ac318e8cb4c0c33615e5af75581d027d5d9))
* Add vpc gateway endpoints to public routes ([#1296](https://github.com/cds-snc/forms-terraform/issues/1296)) ([3cf52e1](https://github.com/cds-snc/forms-terraform/commit/3cf52e18976d17f296d213b4eba1bd59d44a60ec))


### Miscellaneous Chores

* add new database connection URL secret and use it for the App module where Prisma is implemented ([#1288](https://github.com/cds-snc/forms-terraform/issues/1288)) ([997577b](https://github.com/cds-snc/forms-terraform/commit/997577bf5ecc04951d8e765121e38de5ec0f465c))
* add ssm vpc endpoint ([#1298](https://github.com/cds-snc/forms-terraform/issues/1298)) ([0d91f6c](https://github.com/cds-snc/forms-terraform/commit/0d91f6cf77841fdd49b58c26b1332d4c17e72f15))
* **deps:** lock file maintenance ([#1291](https://github.com/cds-snc/forms-terraform/issues/1291)) ([a62a7b2](https://github.com/cds-snc/forms-terraform/commit/a62a7b2e9d51ad62fa7e3db53ce27d32cb2aedca))
* **deps:** update all non-major github action dependencies ([#1290](https://github.com/cds-snc/forms-terraform/issues/1290)) ([b6ed07e](https://github.com/cds-snc/forms-terraform/commit/b6ed07e7a23de6dfe5031fb372aea5f6dbf969e1))
* **deps:** update all non-major github action dependencies ([#1301](https://github.com/cds-snc/forms-terraform/issues/1301)) ([ef98873](https://github.com/cds-snc/forms-terraform/commit/ef98873e2f177f21bb9a26a5fe6baaf459984222))
* enable AWS CodePipeline in production for the GC Forms web app ([#1295](https://github.com/cds-snc/forms-terraform/issues/1295)) ([8971a18](https://github.com/cds-snc/forms-terraform/commit/8971a182a67351d0b8e58ea91e4aad7cecfe2510))
* enable SEV2 alarms to OpsGenie ([#1281](https://github.com/cds-snc/forms-terraform/issues/1281)) ([26ee602](https://github.com/cds-snc/forms-terraform/commit/26ee60201ebb884efcc63d9509638b19c8b57cbe))
* Ensure firewall is only in staging ([#1309](https://github.com/cds-snc/forms-terraform/issues/1309)) ([1e4f87f](https://github.com/cds-snc/forms-terraform/commit/1e4f87f1bd0dcef464c2c40e4e3a526dd0018114))
* fix emoji selection when processing CloudWatch alarm in order to send a message on Slack ([#1284](https://github.com/cds-snc/forms-terraform/issues/1284)) ([8eaa143](https://github.com/cds-snc/forms-terraform/commit/8eaa14339a32ef52db46a5d728b3ad634718b9df))
* fix Slack notification when Github workflow fails ([#1306](https://github.com/cds-snc/forms-terraform/issues/1306)) ([e02b27b](https://github.com/cds-snc/forms-terraform/commit/e02b27b9ab6d94ace35bf08adc8d1bbf41cc58a5))
* remove unused moved blocks ([#1307](https://github.com/cds-snc/forms-terraform/issues/1307)) ([1ffc50d](https://github.com/cds-snc/forms-terraform/commit/1ffc50d9c1ecfa12299f2e862aa1c10de01a11eb))
* synced file(s) with cds-snc/site-reliability-engineering ([#1292](https://github.com/cds-snc/forms-terraform/issues/1292)) ([7418f59](https://github.com/cds-snc/forms-terraform/commit/7418f5919039197f4853b3f3614d3f0451b7691a))
* synced file(s) with cds-snc/site-reliability-engineering ([#1302](https://github.com/cds-snc/forms-terraform/issues/1302)) ([42996af](https://github.com/cds-snc/forms-terraform/commit/42996afd49bf29d0a593afdc5a4f65d08c4e95ab))
* turn off 'user_portal' service until we delete the Terraform code ([#1299](https://github.com/cds-snc/forms-terraform/issues/1299)) ([648aca7](https://github.com/cds-snc/forms-terraform/commit/648aca72bbeeeab81f0d4e701ccbf1b5b34f68c9))

## [3.43.4](https://github.com/cds-snc/forms-terraform/compare/v3.43.3...v3.43.4) (2026-04-08)


### Bug Fixes

* add new ZITADEL_ORGANIZATION env var ([#1274](https://github.com/cds-snc/forms-terraform/issues/1274)) ([109ad9c](https://github.com/cds-snc/forms-terraform/commit/109ad9ca4c6d02ecf8ba30238f18d6af337f37e4))
* pin @gcforms/core package to version 2.2.1 ([#1273](https://github.com/cds-snc/forms-terraform/issues/1273)) ([4e1aa7c](https://github.com/cds-snc/forms-terraform/commit/4e1aa7ce45895d452a05b4f2b9469c2818359f21))
* update terrgrunt, terraform, and cds modules versions ([#1275](https://github.com/cds-snc/forms-terraform/issues/1275)) ([86d77dc](https://github.com/cds-snc/forms-terraform/commit/86d77dc42ead2e9c08f2980a6b819f974a04fd77))


### Miscellaneous Chores

* Add Firewall to block outbound traffic ([#1241](https://github.com/cds-snc/forms-terraform/issues/1241)) ([2247ff9](https://github.com/cds-snc/forms-terraform/commit/2247ff9da4a4f129c6f6e7171f0412a0a517c171))
* **deps:** lock file maintenance ([#1267](https://github.com/cds-snc/forms-terraform/issues/1267)) ([523c4ab](https://github.com/cds-snc/forms-terraform/commit/523c4abb9351dddf61c540956e353fe507d04323))
* **deps:** lock file maintenance ([#1278](https://github.com/cds-snc/forms-terraform/issues/1278)) ([109c8c5](https://github.com/cds-snc/forms-terraform/commit/109c8c5f8a99473629931f324d2f191de2eac7e7))
* **deps:** update all non-major github action dependencies ([#1277](https://github.com/cds-snc/forms-terraform/issues/1277)) ([8dacc13](https://github.com/cds-snc/forms-terraform/commit/8dacc135ec5532a79be0713516bca567bedd877d))
* **deps:** update all patch dependencies ([#1265](https://github.com/cds-snc/forms-terraform/issues/1265)) ([989f9b5](https://github.com/cds-snc/forms-terraform/commit/989f9b54c0e10d09f1a32cf5f5800ec790112fe8))
* remove firewall for now until we figure out what's going on ([#1276](https://github.com/cds-snc/forms-terraform/issues/1276)) ([0c31089](https://github.com/cds-snc/forms-terraform/commit/0c31089e1cdf7604fc48e10f569345b018de2160))
* synced file(s) with cds-snc/site-reliability-engineering ([#1272](https://github.com/cds-snc/forms-terraform/issues/1272)) ([a667442](https://github.com/cds-snc/forms-terraform/commit/a6674424bdce2b2e51ffe57f8f43404d6c25a1d2))
* synced file(s) with cds-snc/site-reliability-engineering ([#1280](https://github.com/cds-snc/forms-terraform/issues/1280)) ([1fd1864](https://github.com/cds-snc/forms-terraform/commit/1fd18642f9973eafff4defd27a1a9e745a36234d))
* upgrade WAF IP Blocklist module to latest version 10.11.4 ([#1282](https://github.com/cds-snc/forms-terraform/issues/1282)) ([97c3359](https://github.com/cds-snc/forms-terraform/commit/97c335971732c8d27c98b9359b1f4b6cbb8d0c65))
* upgrade WAF IP Blocklist to v10.11.3 ([#1279](https://github.com/cds-snc/forms-terraform/issues/1279)) ([b9d786c](https://github.com/cds-snc/forms-terraform/commit/b9d786c07f35210be0e63354ec81f4a1788bd39c))

## [3.43.3](https://github.com/cds-snc/forms-terraform/compare/v3.43.2...v3.43.3) (2026-03-31)


### Bug Fixes

* notify-slack lambda logic should not be interrupted in case it fails to send Slack message ([#1263](https://github.com/cds-snc/forms-terraform/issues/1263)) ([6fc4e38](https://github.com/cds-snc/forms-terraform/commit/6fc4e38023e16975b096083c72e90f14c72cf6cf))
* update Code Pipeline with new user portal repo name ([#1270](https://github.com/cds-snc/forms-terraform/issues/1270)) ([4c7df84](https://github.com/cds-snc/forms-terraform/commit/4c7df846746f75291c71a71030c3b6c61ad7e414))


### Miscellaneous Chores

* add option to increase computing resources for the AWS CodeBuild machine ([#1262](https://github.com/cds-snc/forms-terraform/issues/1262)) ([37d8d45](https://github.com/cds-snc/forms-terraform/commit/37d8d45cc0ea6b24573d738b38e7500a492808f7))
* creation of aws_codebuild_project.ecs_render should depend on creation of aws_iam_role_policy.codepipeline_policy resource ([#1258](https://github.com/cds-snc/forms-terraform/issues/1258)) ([bb804b5](https://github.com/cds-snc/forms-terraform/commit/bb804b53ae993cef7d7a2f260b89dcf20ea0e22b))
* **deps:** update all non-major github action dependencies ([#1266](https://github.com/cds-snc/forms-terraform/issues/1266)) ([57cd1f7](https://github.com/cds-snc/forms-terraform/commit/57cd1f7b49a73a7d28d80fb6f5e930f60605a99d))
* migrate GC Forms app deployment to new Code Pipeline solution (staging only) ([#1227](https://github.com/cds-snc/forms-terraform/issues/1227)) ([7b1b110](https://github.com/cds-snc/forms-terraform/commit/7b1b1100c96a10b93239c25603b50e6425dd8d56))
* modify app name in user_portal_code_pipeline to remove any '_' which would prevent the creation of an underlying S3 bucket ([#1260](https://github.com/cds-snc/forms-terraform/issues/1260)) ([ffc3499](https://github.com/cds-snc/forms-terraform/commit/ffc3499dffb9b45848c1951041ec1415f820efbc))
* new deployment pipeline fixes ([#1259](https://github.com/cds-snc/forms-terraform/issues/1259)) ([f428adc](https://github.com/cds-snc/forms-terraform/commit/f428adcfd9695915adb174dd12d0adfc67d13c89))
* revert changes to the creation of the codepipeline_policy resource (having an inline policy should work fine) ([#1261](https://github.com/cds-snc/forms-terraform/issues/1261)) ([f8bc04a](https://github.com/cds-snc/forms-terraform/commit/f8bc04ab5094efbf482f41e5507b4a5f48fac67c))
* synced file(s) with cds-snc/site-reliability-engineering ([#1268](https://github.com/cds-snc/forms-terraform/issues/1268)) ([fb25a72](https://github.com/cds-snc/forms-terraform/commit/fb25a727187937c2434b1826ba48811ba34f86fe))
* upgrade WAF IP blocklist module ([#1269](https://github.com/cds-snc/forms-terraform/issues/1269)) ([2e0ddf3](https://github.com/cds-snc/forms-terraform/commit/2e0ddf3ac51b0141369d411d03c749af3093e572))

## [3.43.2](https://github.com/cds-snc/forms-terraform/compare/v3.43.1...v3.43.2) (2026-03-23)


### Miscellaneous Chores

* add log filter to notify-slack Lambda to prevent some logs from being sent to Slack ([#1254](https://github.com/cds-snc/forms-terraform/issues/1254)) ([95a27a0](https://github.com/cds-snc/forms-terraform/commit/95a27a084869466da97d4c45a2d275e5a33f4f87))
* **deps:** lock file maintenance ([#1249](https://github.com/cds-snc/forms-terraform/issues/1249)) ([6a2c9b5](https://github.com/cds-snc/forms-terraform/commit/6a2c9b53be8bdb07f1d9c85ea41f329cc2eeb5cc))
* **deps:** lock file maintenance ([#1252](https://github.com/cds-snc/forms-terraform/issues/1252)) ([fb3beaf](https://github.com/cds-snc/forms-terraform/commit/fb3beafa9c20d4380e8393d924cfb067ff22494e))
* **deps:** update all non-major github action dependencies ([#1244](https://github.com/cds-snc/forms-terraform/issues/1244)) ([7451a0d](https://github.com/cds-snc/forms-terraform/commit/7451a0dbc721716a922ff314b7ecbe0ab4c0fffc))
* **deps:** update all non-major github action dependencies ([#1248](https://github.com/cds-snc/forms-terraform/issues/1248)) ([033a69f](https://github.com/cds-snc/forms-terraform/commit/033a69fff5fec88623d5d41c96398b5a1e404a8b))
* **deps:** update all non-major github action dependencies ([#1251](https://github.com/cds-snc/forms-terraform/issues/1251)) ([d407530](https://github.com/cds-snc/forms-terraform/commit/d4075309f0e87ed54d4275c1c8c3a052bdf20f1d))
* **deps:** update all non-major github action dependencies ([#1255](https://github.com/cds-snc/forms-terraform/issues/1255)) ([a8378e2](https://github.com/cds-snc/forms-terraform/commit/a8378e29373c20b9a6588398e1cfd8b65e2e7b05))
* **deps:** update all patch dependencies ([#1247](https://github.com/cds-snc/forms-terraform/issues/1247)) ([04addc5](https://github.com/cds-snc/forms-terraform/commit/04addc5fab944ce9023531bb3d2501873494b155))
* synced file(s) with cds-snc/site-reliability-engineering ([#1246](https://github.com/cds-snc/forms-terraform/issues/1246)) ([2f29f95](https://github.com/cds-snc/forms-terraform/commit/2f29f9502891866286a4ec3293811281471a9bba))
* synced file(s) with cds-snc/site-reliability-engineering ([#1250](https://github.com/cds-snc/forms-terraform/issues/1250)) ([4a4acf6](https://github.com/cds-snc/forms-terraform/commit/4a4acf6a954e0abfd2dd1e34393789000641b42e))
* synced file(s) with cds-snc/site-reliability-engineering ([#1253](https://github.com/cds-snc/forms-terraform/issues/1253)) ([f728de3](https://github.com/cds-snc/forms-terraform/commit/f728de39e2033cd55b18d22343c6e237b056a14c))
* synced file(s) with cds-snc/site-reliability-engineering ([#1256](https://github.com/cds-snc/forms-terraform/issues/1256)) ([a19d46a](https://github.com/cds-snc/forms-terraform/commit/a19d46aa67f5658ab8ea99d691563cdc32af9941))

## [3.43.1](https://github.com/cds-snc/forms-terraform/compare/v3.43.0...v3.43.1) (2026-02-25)


### Miscellaneous Chores

* use GC Forms connectors package to connect to the database instead of the RDSDataClient ([#1242](https://github.com/cds-snc/forms-terraform/issues/1242)) ([ad6206e](https://github.com/cds-snc/forms-terraform/commit/ad6206e4289b7a5ea2b739ead88848fd3bcf4bdc))

## [3.43.0](https://github.com/cds-snc/forms-terraform/compare/v3.42.1...v3.43.0) (2026-02-23)


### Features

* add `/.well-known/security.txt` fixed LB response ([#1228](https://github.com/cds-snc/forms-terraform/issues/1228)) ([1ec8b3f](https://github.com/cds-snc/forms-terraform/commit/1ec8b3f895ffc4e1448977399380de884ff1401f))


### Bug Fixes

* Add placeholder for security_txt_content ([#1235](https://github.com/cds-snc/forms-terraform/issues/1235)) ([e1a02cb](https://github.com/cds-snc/forms-terraform/commit/e1a02cb20df9aa268934080f412876eac4c1d7aa))
* allow security.txt through the WAF ([#1233](https://github.com/cds-snc/forms-terraform/issues/1233)) ([f1acff8](https://github.com/cds-snc/forms-terraform/commit/f1acff848ae9a922dbdc350fa4fbea9f611a4071))
* update docker build commands to work on latest ubuntu version ([#1231](https://github.com/cds-snc/forms-terraform/issues/1231)) ([80ebfa1](https://github.com/cds-snc/forms-terraform/commit/80ebfa19c53b36a0c70fe5419bd6580a7cde8044))


### Miscellaneous Chores

* Add Notify api key environment variable for SSO portal ([#1221](https://github.com/cds-snc/forms-terraform/issues/1221)) ([fe7bf81](https://github.com/cds-snc/forms-terraform/commit/fe7bf8188261d073f5fbdd268b73d08d59dc48d8))
* **deps:** lock file maintenance ([#1224](https://github.com/cds-snc/forms-terraform/issues/1224)) ([958baaa](https://github.com/cds-snc/forms-terraform/commit/958baaad6eef0586dc95e82fb636fd0888982505))
* **deps:** lock file maintenance ([#1230](https://github.com/cds-snc/forms-terraform/issues/1230)) ([64f8394](https://github.com/cds-snc/forms-terraform/commit/64f8394b06b97c7ccd15ed7cb882407bd9babc58))
* **deps:** lock file maintenance ([#1238](https://github.com/cds-snc/forms-terraform/issues/1238)) ([546f650](https://github.com/cds-snc/forms-terraform/commit/546f650025384d22fe4bf79886b1b0a42d62828a))
* **deps:** update all non-major github action dependencies ([#1223](https://github.com/cds-snc/forms-terraform/issues/1223)) ([77c724a](https://github.com/cds-snc/forms-terraform/commit/77c724af3b3f3fcabc14c9d4e87398f1ec369c6f))
* **deps:** update all non-major github action dependencies ([#1229](https://github.com/cds-snc/forms-terraform/issues/1229)) ([e36d592](https://github.com/cds-snc/forms-terraform/commit/e36d592e8b7a55b5b72f7007438fe8598b964964))
* **deps:** update all non-major github action dependencies ([#1237](https://github.com/cds-snc/forms-terraform/issues/1237)) ([d608517](https://github.com/cds-snc/forms-terraform/commit/d6085179ea66af282ac90bdeb794d6d65f16adef))
* Modify IDP and App/API WAF to block by default ([#1226](https://github.com/cds-snc/forms-terraform/issues/1226)) ([9b3960d](https://github.com/cds-snc/forms-terraform/commit/9b3960db9355f2fdbbf28aaf6b9f6f1742cd765b))
* synced file(s) with cds-snc/site-reliability-engineering ([#1225](https://github.com/cds-snc/forms-terraform/issues/1225)) ([2a8bbf7](https://github.com/cds-snc/forms-terraform/commit/2a8bbf7f2b08e75e78ad398f08a4c9f0fa40312e))
* synced file(s) with cds-snc/site-reliability-engineering ([#1232](https://github.com/cds-snc/forms-terraform/issues/1232)) ([9424543](https://github.com/cds-snc/forms-terraform/commit/94245431a88620969c27c492feb901415ddcdb38))
* synced file(s) with cds-snc/site-reliability-engineering ([#1236](https://github.com/cds-snc/forms-terraform/issues/1236)) ([be93f65](https://github.com/cds-snc/forms-terraform/commit/be93f656575f1aff101e6a0d4b24fd4171e0c276))
* synced file(s) with cds-snc/site-reliability-engineering ([#1240](https://github.com/cds-snc/forms-terraform/issues/1240)) ([dc0343e](https://github.com/cds-snc/forms-terraform/commit/dc0343e539071258d3d64a9bbd364db360ebd444))
* update gcforms/connectors package ([#1239](https://github.com/cds-snc/forms-terraform/issues/1239)) ([3a07d73](https://github.com/cds-snc/forms-terraform/commit/3a07d73639292d1291db040280145c095f8fc102))
* Update RDS engine to 17.7 ([#1234](https://github.com/cds-snc/forms-terraform/issues/1234)) ([361917a](https://github.com/cds-snc/forms-terraform/commit/361917a3ff15b671496fec5b5c68c1a4d4bbd5c9))

## [3.42.1](https://github.com/cds-snc/forms-terraform/compare/v3.42.0...v3.42.1) (2026-02-02)


### Bug Fixes

* update Redis parameter group for new engine ([#1217](https://github.com/cds-snc/forms-terraform/issues/1217)) ([de942eb](https://github.com/cds-snc/forms-terraform/commit/de942ebc9c89fa55adb7fd31c019e8befa726696))


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1219](https://github.com/cds-snc/forms-terraform/issues/1219)) ([5db6c5e](https://github.com/cds-snc/forms-terraform/commit/5db6c5e1068d83d89e6b3f71798bfdab003e3f90))
* **deps:** update all non-major github action dependencies ([#1218](https://github.com/cds-snc/forms-terraform/issues/1218)) ([58e1201](https://github.com/cds-snc/forms-terraform/commit/58e120188e5f4a4beff7167767db6b0e8e9cbcc4))
* prep for migration of alpha domain ([#1214](https://github.com/cds-snc/forms-terraform/issues/1214)) ([1c52f4c](https://github.com/cds-snc/forms-terraform/commit/1c52f4cec6569c7c10b60080d1fa54c7d99870d9))
* synced file(s) with cds-snc/site-reliability-engineering ([#1220](https://github.com/cds-snc/forms-terraform/issues/1220)) ([f592faa](https://github.com/cds-snc/forms-terraform/commit/f592faaa314c264c4be7188121e079d3bcb746c1))
* Update idp cluster name ([#1215](https://github.com/cds-snc/forms-terraform/issues/1215)) ([7846155](https://github.com/cds-snc/forms-terraform/commit/78461559d0e9836075add031770106ac3471ee26))

## [3.42.0](https://github.com/cds-snc/forms-terraform/compare/v3.41.3...v3.42.0) (2026-01-26)


### Features

* handle client IP from audit logs ([#1201](https://github.com/cds-snc/forms-terraform/issues/1201)) ([402ed2d](https://github.com/cds-snc/forms-terraform/commit/402ed2dd19060d677f96d3d4ea149a285200feaf))
* idp login user portal ([#1183](https://github.com/cds-snc/forms-terraform/issues/1183)) ([df094f4](https://github.com/cds-snc/forms-terraform/commit/df094f4729055a4ec9c2c5ad7c78691f3fe59181))


### Bug Fixes

* Allow internal IDP ECS traffic ([#1200](https://github.com/cds-snc/forms-terraform/issues/1200)) ([faf789f](https://github.com/cds-snc/forms-terraform/commit/faf789fe1e3f1e9353b04b48905df838c2727f0e))
* ecs user portal configuration ([#1196](https://github.com/cds-snc/forms-terraform/issues/1196)) ([89f211c](https://github.com/cds-snc/forms-terraform/commit/89f211c38afb9c0015522335cf82df77d37101ed))
* IDP cluster name reference ([#1198](https://github.com/cds-snc/forms-terraform/issues/1198)) ([634e4e0](https://github.com/cds-snc/forms-terraform/commit/634e4e0c36eaaea924ec256f13e8ce35372d686f))
* idp ecs cluster ([#1197](https://github.com/cds-snc/forms-terraform/issues/1197)) ([27142e7](https://github.com/cds-snc/forms-terraform/commit/27142e7a0085744e99f567930f0e70213f7f849e))
* idp user portal blue green deployment ([#1202](https://github.com/cds-snc/forms-terraform/issues/1202)) ([ec43a25](https://github.com/cds-snc/forms-terraform/commit/ec43a2595c129e46e709bfb4d2297b0a5dee082f))
* idp waf text transformation priorities ([#1199](https://github.com/cds-snc/forms-terraform/issues/1199)) ([d4ba0a6](https://github.com/cds-snc/forms-terraform/commit/d4ba0a63c79253ce80fcfbc267831474dd71d1bf))
* ignore or on dynamic blocks until we have multiple domains ([#1195](https://github.com/cds-snc/forms-terraform/issues/1195)) ([4b685e8](https://github.com/cds-snc/forms-terraform/commit/4b685e809d5aa9cf5f64f055ba59ba8b99e87189))
* spelling of var to vars ([#1194](https://github.com/cds-snc/forms-terraform/issues/1194)) ([72ae3ee](https://github.com/cds-snc/forms-terraform/commit/72ae3ee56b8e12c347a9ee8644670bd3eaa8bb44))


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1206](https://github.com/cds-snc/forms-terraform/issues/1206)) ([fab2dd0](https://github.com/cds-snc/forms-terraform/commit/fab2dd0cfd0bd0b3970eda21f028084050ef6710))
* **deps:** lock file maintenance ([#1211](https://github.com/cds-snc/forms-terraform/issues/1211)) ([25bb6f6](https://github.com/cds-snc/forms-terraform/commit/25bb6f6d90ee6f4f8543c3e7c6b9ca75be3d4e49))
* **deps:** update all non-major github action dependencies ([#1205](https://github.com/cds-snc/forms-terraform/issues/1205)) ([422f88e](https://github.com/cds-snc/forms-terraform/commit/422f88eacb68bbf37ae6a088f4e70f24ef2904af))
* **deps:** update all non-major github action dependencies ([#1210](https://github.com/cds-snc/forms-terraform/issues/1210)) ([c648b44](https://github.com/cds-snc/forms-terraform/commit/c648b4418bd738fc0f21beda2d2d169e0af5e47e))
* disable OpsGenie for Staging environment ([#1193](https://github.com/cds-snc/forms-terraform/issues/1193)) ([40a9e12](https://github.com/cds-snc/forms-terraform/commit/40a9e12f8872a6db2274ecea954425134f1f5345))
* enable OpsGenie for Staging environment ([#1192](https://github.com/cds-snc/forms-terraform/issues/1192)) ([7ec974c](https://github.com/cds-snc/forms-terraform/commit/7ec974ccdcfb014361a89e029e65a3cc2d7b23f7))
* modify Nagware email content ([#1204](https://github.com/cds-snc/forms-terraform/issues/1204)) ([d9f7589](https://github.com/cds-snc/forms-terraform/commit/d9f758960a32159f06147b2b73a1b887d114190d))
* replace Slack Incoming Webhooks with SRE Bot Slack app ([#1185](https://github.com/cds-snc/forms-terraform/issues/1185)) ([797cae6](https://github.com/cds-snc/forms-terraform/commit/797cae666c8441d1219935224c8abe1eff8d855e))
* synced file(s) with cds-snc/site-reliability-engineering ([#1207](https://github.com/cds-snc/forms-terraform/issues/1207)) ([e5be433](https://github.com/cds-snc/forms-terraform/commit/e5be4332db307002b3c92d8053132831f01210b7))
* synced file(s) with cds-snc/site-reliability-engineering ([#1208](https://github.com/cds-snc/forms-terraform/issues/1208)) ([c08626d](https://github.com/cds-snc/forms-terraform/commit/c08626d682f0a09d84cfa35f2c604f527873a733))
* synced file(s) with cds-snc/site-reliability-engineering ([#1213](https://github.com/cds-snc/forms-terraform/issues/1213)) ([d8b449c](https://github.com/cds-snc/forms-terraform/commit/d8b449c6210d27838c9958cb0968d9b592fb2a1e))
* update waf to allow fonts path ([#1209](https://github.com/cds-snc/forms-terraform/issues/1209)) ([02031a5](https://github.com/cds-snc/forms-terraform/commit/02031a592ac416b7608703625fe0ace075675318))

## [3.41.3](https://github.com/cds-snc/forms-terraform/compare/v3.41.2...v3.41.3) (2026-01-12)


### Bug Fixes

* handle undefined description when sending audit log to Slack ([#1184](https://github.com/cds-snc/forms-terraform/issues/1184)) ([6a2b45e](https://github.com/cds-snc/forms-terraform/commit/6a2b45e7a828a5a22e71dc6148e6560312ff8042))
* response archiver can handle file attachments deletion when there is more than 1000 items to delete ([#1187](https://github.com/cds-snc/forms-terraform/issues/1187)) ([af2bc13](https://github.com/cds-snc/forms-terraform/commit/af2bc13b78bf00021a047ea9947f68a6129375ca))


### Miscellaneous Chores

* add event description interpolation for audit log events ([#1180](https://github.com/cds-snc/forms-terraform/issues/1180)) ([8f74264](https://github.com/cds-snc/forms-terraform/commit/8f74264a778910807ff8db600374fce33b6401da))
* **deps:** lock file maintenance ([#1178](https://github.com/cds-snc/forms-terraform/issues/1178)) ([1921190](https://github.com/cds-snc/forms-terraform/commit/1921190619ec348a98598f48ca2356ba116ed768))
* **deps:** lock file maintenance ([#1182](https://github.com/cds-snc/forms-terraform/issues/1182)) ([c10a1e7](https://github.com/cds-snc/forms-terraform/commit/c10a1e7b59bf41c643df3d94351bcf334eb11d96))
* **deps:** lock file maintenance ([#1189](https://github.com/cds-snc/forms-terraform/issues/1189)) ([a5107cb](https://github.com/cds-snc/forms-terraform/commit/a5107cb593abd86bc9cbf676cae42536fe2e13e6))
* **deps:** update all non-major github action dependencies ([#1169](https://github.com/cds-snc/forms-terraform/issues/1169)) ([15c94e9](https://github.com/cds-snc/forms-terraform/commit/15c94e9a59758585b9dc9664819418c3af6dabb4))
* **deps:** update all non-major github action dependencies ([#1177](https://github.com/cds-snc/forms-terraform/issues/1177)) ([4dcee42](https://github.com/cds-snc/forms-terraform/commit/4dcee42b845608bd861375924d7531a5fca12c51))
* **deps:** update all non-major github action dependencies ([#1181](https://github.com/cds-snc/forms-terraform/issues/1181)) ([0c5b3c2](https://github.com/cds-snc/forms-terraform/commit/0c5b3c24ae71532e83d0b46238c5db78a06cdbc0))
* **deps:** update all non-major github action dependencies ([#1188](https://github.com/cds-snc/forms-terraform/issues/1188)) ([ac34f87](https://github.com/cds-snc/forms-terraform/commit/ac34f87c274010d2265e9c2890f273711fa4b8bd))
* synced file(s) with cds-snc/site-reliability-engineering ([#1176](https://github.com/cds-snc/forms-terraform/issues/1176)) ([5e874da](https://github.com/cds-snc/forms-terraform/commit/5e874da69b3f3992300b45bfab0110e1af9370a6))
* synced file(s) with cds-snc/site-reliability-engineering ([#1179](https://github.com/cds-snc/forms-terraform/issues/1179)) ([ce6d9a5](https://github.com/cds-snc/forms-terraform/commit/ce6d9a529affa76e37149ec92f9ee27f6cd8bffc))
* synced file(s) with cds-snc/site-reliability-engineering ([#1186](https://github.com/cds-snc/forms-terraform/issues/1186)) ([fc2d410](https://github.com/cds-snc/forms-terraform/commit/fc2d41022779143c73b5141ecf2b4625d3e47933))
* synced file(s) with cds-snc/site-reliability-engineering ([#1190](https://github.com/cds-snc/forms-terraform/issues/1190)) ([c226422](https://github.com/cds-snc/forms-terraform/commit/c226422cad66cfef6ac128a1c01564d18fa46942))

## [3.41.2](https://github.com/cds-snc/forms-terraform/compare/v3.41.1...v3.41.2) (2025-12-16)


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1170](https://github.com/cds-snc/forms-terraform/issues/1170)) ([03fefcb](https://github.com/cds-snc/forms-terraform/commit/03fefcba6b99f54ec519f08bd9d86c3ccc21de44))
* **deps:** update all patch dependencies ([#1173](https://github.com/cds-snc/forms-terraform/issues/1173)) ([69ca3d0](https://github.com/cds-snc/forms-terraform/commit/69ca3d0608f282f30355f19a6f8111cfac0237b6))
* rework handling of submission attachment under 100 bytes ([#1171](https://github.com/cds-snc/forms-terraform/issues/1171)) ([985c0ad](https://github.com/cds-snc/forms-terraform/commit/985c0add83005e1ffeab43b7dcba53c3bc4f34a7))
* update zitadel to V4 ([#1174](https://github.com/cds-snc/forms-terraform/issues/1174)) ([6a343dd](https://github.com/cds-snc/forms-terraform/commit/6a343dd882ed14fd8734ffc52bee0c61d17e9ed5))

## [3.41.1](https://github.com/cds-snc/forms-terraform/compare/v3.41.0...v3.41.1) (2025-12-05)


### Bug Fixes

* Small files less than 100 Bytes are processed ([#1168](https://github.com/cds-snc/forms-terraform/issues/1168)) ([f3c1278](https://github.com/cds-snc/forms-terraform/commit/f3c1278b015cafab2ae2fde0da1b1ba2b7438bf5))


### Miscellaneous Chores

* add support for submission attachments in vault integrity lambda ([#1166](https://github.com/cds-snc/forms-terraform/issues/1166)) ([5ed9c40](https://github.com/cds-snc/forms-terraform/commit/5ed9c403576582848a276bbf9b0c5585546c4f53))

## [3.41.0](https://github.com/cds-snc/forms-terraform/compare/v3.40.1...v3.41.0) (2025-12-01)


### Features

* Reliability queue lambda batching ([#1158](https://github.com/cds-snc/forms-terraform/issues/1158)) ([05e8bb4](https://github.com/cds-snc/forms-terraform/commit/05e8bb4c312a926e211c9a5afec26e97bbde56e9))


### Bug Fixes

* CSV file with defined encoding should not be flagged as malicious ([#1163](https://github.com/cds-snc/forms-terraform/issues/1163)) ([0f18ebd](https://github.com/cds-snc/forms-terraform/commit/0f18ebd2b17b8b875f9de762d1a28babd297004f))


### Miscellaneous Chores

* **deps:** update all patch dependencies ([#1165](https://github.com/cds-snc/forms-terraform/issues/1165)) ([9e39b52](https://github.com/cds-snc/forms-terraform/commit/9e39b5291bc5f18e0a99625de5c067ebecbd2cc2))
* limit API request size for headers, cookies and body ([#1160](https://github.com/cds-snc/forms-terraform/issues/1160)) ([4de982c](https://github.com/cds-snc/forms-terraform/commit/4de982cb03ef66e8f8eb10bc31c57399724e9959))
* synced file(s) with cds-snc/site-reliability-engineering ([#1164](https://github.com/cds-snc/forms-terraform/issues/1164)) ([3d3a4c0](https://github.com/cds-snc/forms-terraform/commit/3d3a4c0a7972321ab19e28598b1518b22e137eb4))

## [3.40.1](https://github.com/cds-snc/forms-terraform/compare/v3.40.0...v3.40.1) (2025-11-17)


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1149](https://github.com/cds-snc/forms-terraform/issues/1149)) ([6adbe45](https://github.com/cds-snc/forms-terraform/commit/6adbe45d7f7c269fbdf629423c12f62691b5aebf))
* **deps:** lock file maintenance ([#1156](https://github.com/cds-snc/forms-terraform/issues/1156)) ([e90f179](https://github.com/cds-snc/forms-terraform/commit/e90f179424679073d6918cdd1c80945e53a96198))
* **deps:** update all non-major github action dependencies ([#1148](https://github.com/cds-snc/forms-terraform/issues/1148)) ([bb54932](https://github.com/cds-snc/forms-terraform/commit/bb54932ae588efd79602c0175e272078cd1e2876))
* **deps:** update all non-major github action dependencies ([#1155](https://github.com/cds-snc/forms-terraform/issues/1155)) ([30e478b](https://github.com/cds-snc/forms-terraform/commit/30e478bab249e4eb5c238a881eef5bba51ff531e))
* **deps:** update ghcr.io/zitadel/zitadel docker tag to v3.4.4 ([#1154](https://github.com/cds-snc/forms-terraform/issues/1154)) ([f1fc7cb](https://github.com/cds-snc/forms-terraform/commit/f1fc7cbdec4ba72940ac7b1f4668d414743f8073))
* synced file(s) with cds-snc/site-reliability-engineering ([#1151](https://github.com/cds-snc/forms-terraform/issues/1151)) ([3c9f3c3](https://github.com/cds-snc/forms-terraform/commit/3c9f3c3b7a9af2e2f13d40876874d6fe94c03388))
* synced file(s) with cds-snc/site-reliability-engineering ([#1153](https://github.com/cds-snc/forms-terraform/issues/1153)) ([af8e24b](https://github.com/cds-snc/forms-terraform/commit/af8e24b321fdf3d1da14a616106d09eec4c2342a))
* synced file(s) with cds-snc/site-reliability-engineering ([#1157](https://github.com/cds-snc/forms-terraform/issues/1157)) ([4d4aa78](https://github.com/cds-snc/forms-terraform/commit/4d4aa787adb6bc03aa83dbba81ac0e8a34139d50))
* update @gcforms/core package to version 2.0.1 to get latest allowed file type list ([#1152](https://github.com/cds-snc/forms-terraform/issues/1152)) ([b9cbd52](https://github.com/cds-snc/forms-terraform/commit/b9cbd525c14ffc228943781b36dff9b712698bba))

## [3.40.0](https://github.com/cds-snc/forms-terraform/compare/v3.39.2...v3.40.0) (2025-11-04)


### Features

* add internal file validation layer ([#1138](https://github.com/cds-snc/forms-terraform/issues/1138)) ([7d867ce](https://github.com/cds-snc/forms-terraform/commit/7d867ce4590741963b922abae8616b3c3a9160a6))
* Add md5 digest value to vault ([#1146](https://github.com/cds-snc/forms-terraform/issues/1146)) ([685e577](https://github.com/cds-snc/forms-terraform/commit/685e577c639715768cb90d0d1e4472faf955dbc6))


### Miscellaneous Chores

* **deps:** lock file maintenance ([#1143](https://github.com/cds-snc/forms-terraform/issues/1143)) ([c80a887](https://github.com/cds-snc/forms-terraform/commit/c80a887e08ecdaeee6d36b56fc6640ec374466b4))
* **deps:** update all non-major github action dependencies ([#1142](https://github.com/cds-snc/forms-terraform/issues/1142)) ([5c7e6a0](https://github.com/cds-snc/forms-terraform/commit/5c7e6a0393d7b41c9131daa92c717bb66ef5f6d1))
* **deps:** update ghcr.io/zitadel/zitadel docker tag to v3.4.3 ([#1141](https://github.com/cds-snc/forms-terraform/issues/1141)) ([a50d8f8](https://github.com/cds-snc/forms-terraform/commit/a50d8f893f303d47a4981f7a83c32aa8d09565f6))
* synced file(s) with cds-snc/site-reliability-engineering ([#1145](https://github.com/cds-snc/forms-terraform/issues/1145)) ([eeedd08](https://github.com/cds-snc/forms-terraform/commit/eeedd08f97fd47640e1584221ab4357271bee0c4))

## [3.39.2](https://github.com/cds-snc/forms-terraform/compare/v3.39.1...v3.39.2) (2025-10-29)


### Bug Fixes

* Add perms to pr review env to access audit logs ([#1140](https://github.com/cds-snc/forms-terraform/issues/1140)) ([9b88f11](https://github.com/cds-snc/forms-terraform/commit/9b88f118c5ca0aa5bf9aae43df643c46b29c7d8d))
* modify post url config and add meta data ([#1139](https://github.com/cds-snc/forms-terraform/issues/1139)) ([1849d24](https://github.com/cds-snc/forms-terraform/commit/1849d244a76115c5527257f3577d491a81c29539))
* remove the use of JSON.stringify in console logs when formatting errors from external services ([#1123](https://github.com/cds-snc/forms-terraform/issues/1123)) ([ce2eb2c](https://github.com/cds-snc/forms-terraform/commit/ce2eb2cb4c40b3c9217c3a91f0490bf0277a6e9e))


### Miscellaneous Chores

* Add checksum for file uploads ([#1135](https://github.com/cds-snc/forms-terraform/issues/1135)) ([319b80a](https://github.com/cds-snc/forms-terraform/commit/319b80a9293f97c9fce745d15bcaf6fb78e46a2c))
* **deps:** lock file maintenance ([#1116](https://github.com/cds-snc/forms-terraform/issues/1116)) ([a58dc7e](https://github.com/cds-snc/forms-terraform/commit/a58dc7ef3f9d5ec28a059c6c6be5c6b8991a5187))
* **deps:** lock file maintenance ([#1119](https://github.com/cds-snc/forms-terraform/issues/1119)) ([99f28a0](https://github.com/cds-snc/forms-terraform/commit/99f28a02a7fbf05a51e3f024edacf961665d4928))
* **deps:** lock file maintenance ([#1134](https://github.com/cds-snc/forms-terraform/issues/1134)) ([2ab8cc3](https://github.com/cds-snc/forms-terraform/commit/2ab8cc37cf69fbb6fb4a36febb44c2362db51aaf))
* **deps:** update all non-major github action dependencies ([#1115](https://github.com/cds-snc/forms-terraform/issues/1115)) ([d8d4b25](https://github.com/cds-snc/forms-terraform/commit/d8d4b25efd9f96acf1595dce0ea32eb71cda562c))
* **deps:** update all non-major github action dependencies ([#1118](https://github.com/cds-snc/forms-terraform/issues/1118)) ([577c76c](https://github.com/cds-snc/forms-terraform/commit/577c76c4482c17c3009ea62e5c54f136ac31d3e5))
* **deps:** update all non-major github action dependencies ([#1133](https://github.com/cds-snc/forms-terraform/issues/1133)) ([75e4516](https://github.com/cds-snc/forms-terraform/commit/75e45161da4136e192344f94994068cab3e5f2b1))
* limit to 10 the number of concurrent audit logs lambda running at a time ([#1109](https://github.com/cds-snc/forms-terraform/issues/1109)) ([6d3716c](https://github.com/cds-snc/forms-terraform/commit/6d3716c24d4e4b5bb2d6a105005ce214b9e56fc9))
* limit to 5 the number of concurrent audit logs lambda running at a time ([#1112](https://github.com/cds-snc/forms-terraform/issues/1112)) ([fbcb5c2](https://github.com/cds-snc/forms-terraform/commit/fbcb5c251b5c58eab42d60f33db69eb18ef26e61))
* synced file(s) with cds-snc/site-reliability-engineering ([#1108](https://github.com/cds-snc/forms-terraform/issues/1108)) ([040cc44](https://github.com/cds-snc/forms-terraform/commit/040cc4499bf3847b893361435c9cdc799a27ac05))
* synced file(s) with cds-snc/site-reliability-engineering ([#1117](https://github.com/cds-snc/forms-terraform/issues/1117)) ([1108aaf](https://github.com/cds-snc/forms-terraform/commit/1108aaf25b5e6bf9af95b82505daabbb8105914d))
* synced file(s) with cds-snc/site-reliability-engineering ([#1121](https://github.com/cds-snc/forms-terraform/issues/1121)) ([264aefb](https://github.com/cds-snc/forms-terraform/commit/264aefbc7473f842c36bb942769850a781881c6b))
* synced file(s) with cds-snc/site-reliability-engineering ([#1122](https://github.com/cds-snc/forms-terraform/issues/1122)) ([968cc06](https://github.com/cds-snc/forms-terraform/commit/968cc06c78ac9946e10639c4367def1c4da530bf))
* synced file(s) with cds-snc/site-reliability-engineering ([#1136](https://github.com/cds-snc/forms-terraform/issues/1136)) ([9e59463](https://github.com/cds-snc/forms-terraform/commit/9e594636443b3c3c815f8898d385f8c9ce7e8a60))
* update dependencies ([#1111](https://github.com/cds-snc/forms-terraform/issues/1111)) ([027d930](https://github.com/cds-snc/forms-terraform/commit/027d930ae5c0c8c601279878d452f4b3f308085a))
* update GCForms connectors package to version 2.2.12 ([#1113](https://github.com/cds-snc/forms-terraform/issues/1113)) ([2c037d2](https://github.com/cds-snc/forms-terraform/commit/2c037d2e9a91d7eb9a3136c51e71f9639c820e51))
* upgrade aurora-postgresql to 16.8 for the IdP module ([#1120](https://github.com/cds-snc/forms-terraform/issues/1120)) ([e48dcb0](https://github.com/cds-snc/forms-terraform/commit/e48dcb06748d0d5d3ce8512fceabba9eede0dea5))

## [3.39.1](https://github.com/cds-snc/forms-terraform/compare/v3.39.0...v3.39.1) (2025-10-07)


### Bug Fixes

* alarms not properly detecting when new messages are available in DLQ ([#1104](https://github.com/cds-snc/forms-terraform/issues/1104)) ([b6d6dfa](https://github.com/cds-snc/forms-terraform/commit/b6d6dfa160cae922e8d377f1b5be6b7f5b186f07))
* archiver lambdas timing out ([#1102](https://github.com/cds-snc/forms-terraform/issues/1102)) ([b9323ae](https://github.com/cds-snc/forms-terraform/commit/b9323ae1e4d9b446b94886a8f7622eeb0062a608))
* DLQ alarms should use name of queue instead of ARN ([#1105](https://github.com/cds-snc/forms-terraform/issues/1105)) ([c64e33d](https://github.com/cds-snc/forms-terraform/commit/c64e33d965606c27c38b6c0ab9b2b95d87dee98e))
* Udate RDS to latest available engine ([#1107](https://github.com/cds-snc/forms-terraform/issues/1107)) ([ce0ebda](https://github.com/cds-snc/forms-terraform/commit/ce0ebda83554945e47ea520080f63595aea18571))


### Miscellaneous Chores

* convert error logs to info logs when processing audit logs and detecting duplication or unprocessed items ([#1103](https://github.com/cds-snc/forms-terraform/issues/1103)) ([0ee8b39](https://github.com/cds-snc/forms-terraform/commit/0ee8b398ea9d527c53823c7602b6fd561d2a6a53))
* **deps:** update all non-major github action dependencies ([#1095](https://github.com/cds-snc/forms-terraform/issues/1095)) ([e3c90c4](https://github.com/cds-snc/forms-terraform/commit/e3c90c4114362090267288f596960c15129a1ebe))
* **deps:** update dependency axios to v1.12.0 [security] ([#1101](https://github.com/cds-snc/forms-terraform/issues/1101)) ([c6fabb0](https://github.com/cds-snc/forms-terraform/commit/c6fabb0023364c6352c541806f9f617f2eb56f7a))
* revert one specific change around Makefile install command in the load testing lambda ([#1099](https://github.com/cds-snc/forms-terraform/issues/1099)) ([e233f1c](https://github.com/cds-snc/forms-terraform/commit/e233f1c4bd62f8ab350ac96e546fb6325d2c547b))
* synced file(s) with cds-snc/site-reliability-engineering ([#1106](https://github.com/cds-snc/forms-terraform/issues/1106)) ([e21d32e](https://github.com/cds-snc/forms-terraform/commit/e21d32e53b1fbfea01c781a3fe95c75eac190d48))

## [3.39.0](https://github.com/cds-snc/forms-terraform/compare/v3.38.2...v3.39.0) (2025-09-10)


### Features

* Add file add to attachment array ([#1091](https://github.com/cds-snc/forms-terraform/issues/1091)) ([4a5d4d8](https://github.com/cds-snc/forms-terraform/commit/4a5d4d807205b1e4c9e89bc49c14ba8fc6fb0a94))


### Bug Fixes

* Add cors to retrieve vault files ([#1093](https://github.com/cds-snc/forms-terraform/issues/1093)) ([7450f67](https://github.com/cds-snc/forms-terraform/commit/7450f67d9bb659a20fdc51cd126f2481ef00c3d4))
* load test bug related to compatibility between invokust and locust ([#1094](https://github.com/cds-snc/forms-terraform/issues/1094)) ([73c2861](https://github.com/cds-snc/forms-terraform/commit/73c2861f10e6b5fc9ae79153561912ce1e795e45))
* Reliability Queue can handle new response date format ([#1098](https://github.com/cds-snc/forms-terraform/issues/1098)) ([ea660cf](https://github.com/cds-snc/forms-terraform/commit/ea660cf9ccb839018038da6b14622a7c060e310c))


### Miscellaneous Chores

* increase ECS allocated resources for API server ([#1097](https://github.com/cds-snc/forms-terraform/issues/1097)) ([c66c8fe](https://github.com/cds-snc/forms-terraform/commit/c66c8fee754affc36d06fe11687dfdf670069a6c))

## [3.38.2](https://github.com/cds-snc/forms-terraform/compare/v3.38.1...v3.38.2) (2025-09-02)


### Bug Fixes

* Allow OIDC login for Zitadel ([#1086](https://github.com/cds-snc/forms-terraform/issues/1086)) ([73e0179](https://github.com/cds-snc/forms-terraform/commit/73e0179244cf6e97a9f17166561e34aeefa73bdd))
* deployment of aws_s3_bucket_notification Terraform resource breaks Guard Duty integration ([#1089](https://github.com/cds-snc/forms-terraform/issues/1089)) ([6514a8a](https://github.com/cds-snc/forms-terraform/commit/6514a8a6f2900eb8b64b2f3d1885600edd33ded0))
* handle file attachments with email delivery method ([#1088](https://github.com/cds-snc/forms-terraform/issues/1088)) ([9693941](https://github.com/cds-snc/forms-terraform/commit/96939417f40412e5985e26837b12df77b276d122))


### Miscellaneous Chores

* **deps:** update all non-major docker images ([#882](https://github.com/cds-snc/forms-terraform/issues/882)) ([f9099ac](https://github.com/cds-snc/forms-terraform/commit/f9099ace70242d37ab694d77cedab0595d382e0d))
* **deps:** update all non-major github action dependencies ([#1065](https://github.com/cds-snc/forms-terraform/issues/1065)) ([8fd92f7](https://github.com/cds-snc/forms-terraform/commit/8fd92f7da2eee5e7ef873b0edfbf1b7aeb18a568))
* increase Nagware lambda max memory size to 512 MB ([#1084](https://github.com/cds-snc/forms-terraform/issues/1084)) ([7ea328e](https://github.com/cds-snc/forms-terraform/commit/7ea328e3d23c8c08f166381f48dddacfb5ee70fa))
* update waf ip block version ([#1087](https://github.com/cds-snc/forms-terraform/issues/1087)) ([35f4fb2](https://github.com/cds-snc/forms-terraform/commit/35f4fb262866b550e7d1d3754b9f3bb99bdec5bb))

## [3.38.1](https://github.com/cds-snc/forms-terraform/compare/v3.38.0...v3.38.1) (2025-08-27)


### Bug Fixes

* Typo in production lambda list ([#1082](https://github.com/cds-snc/forms-terraform/issues/1082)) ([5e6805e](https://github.com/cds-snc/forms-terraform/commit/5e6805ea59becc9ce81d147cc4447d740910db76))

## [3.38.0](https://github.com/cds-snc/forms-terraform/compare/v3.37.0...v3.38.0) (2025-08-27)


### Features

* Enables AWS XRay for Lambda's and preps App Infra ([#1050](https://github.com/cds-snc/forms-terraform/issues/1050)) ([d4ce608](https://github.com/cds-snc/forms-terraform/commit/d4ce6083b451444d6b2dd88851e9a65b9ab74b76))
* enhance load test lambda to allow test form assignation based on thread id ([#1073](https://github.com/cds-snc/forms-terraform/issues/1073)) ([157109a](https://github.com/cds-snc/forms-terraform/commit/157109af7624198be4f1fae7b5d1a2e10a43adde))
* File Processing with S3 ([#1064](https://github.com/cds-snc/forms-terraform/issues/1064)) ([8e58bbf](https://github.com/cds-snc/forms-terraform/commit/8e58bbfa64226141360cb9f611e58c77bcc88c5d))
* revamp API load testing scenario ([#1062](https://github.com/cds-snc/forms-terraform/issues/1062)) ([f7be090](https://github.com/cds-snc/forms-terraform/commit/f7be0902ca9af4a5b9c37079e40ac7bc701cc0f7))


### Bug Fixes

* DLQ consumer compatibility with SQS standard queue ([#1070](https://github.com/cds-snc/forms-terraform/issues/1070)) ([efb7f12](https://github.com/cds-snc/forms-terraform/commit/efb7f125ccd35500b81af73193873b2ed212cd4f))
* handle non existing submission when getting file upload events from S3 for a submission that was already processed ([#1069](https://github.com/cds-snc/forms-terraform/issues/1069)) ([3bc88f5](https://github.com/cds-snc/forms-terraform/commit/3bc88f58a8a52211d355d791e025f0e048e3d11d))
* Lmbda workflow build matrix ([#1080](https://github.com/cds-snc/forms-terraform/issues/1080)) ([9818b2b](https://github.com/cds-snc/forms-terraform/commit/9818b2bc28207c59cc9a92dcfedcd801c71704b1))
* remove old version of file_scanning ([#1067](https://github.com/cds-snc/forms-terraform/issues/1067)) ([ac28c8b](https://github.com/cds-snc/forms-terraform/commit/ac28c8b999263929b541d6f3085bf8e3f301ba94))
* replace old FileKeysCreatedAt with new HasFileKeysByCreatedAt to resolve issue with primary key being too large ([#1068](https://github.com/cds-snc/forms-terraform/issues/1068)) ([feb91c1](https://github.com/cds-snc/forms-terraform/commit/feb91c10a2f99cb46c3885610b241d6d6501ee4f))
* try to add back ZITADEL_DATABASE_POSTGRES_USER_USERNAME and associated PASSWORD to Zitadel ECS task definition ([#1078](https://github.com/cds-snc/forms-terraform/issues/1078)) ([e2f9aea](https://github.com/cds-snc/forms-terraform/commit/e2f9aeac2bb6bae2ff7824ed476c44f3cd29fa98))
* trying to fix recurring Zitadel Notifier errors ([#1075](https://github.com/cds-snc/forms-terraform/issues/1075)) ([2873600](https://github.com/cds-snc/forms-terraform/commit/28736001aa31adb6ab968083f5c280b9d36ed05f))


### Miscellaneous Chores

* delete IdP RDS Proxy ([#1077](https://github.com/cds-snc/forms-terraform/issues/1077)) ([f49e17d](https://github.com/cds-snc/forms-terraform/commit/f49e17db173420d6574ccb7f7301d7a21f56a409))
* **deps:** update aws-actions/amazon-ecs-render-task-definition action to v1.7.4 ([#1056](https://github.com/cds-snc/forms-terraform/issues/1056)) ([4e4d15d](https://github.com/cds-snc/forms-terraform/commit/4e4d15dffe0f23488761136fd1e9039135562469))
* improve skip log message in file upload processor lambda ([#1071](https://github.com/cds-snc/forms-terraform/issues/1071)) ([6a8ec47](https://github.com/cds-snc/forms-terraform/commit/6a8ec478b5794a6a6b3b8ae836eb2eae3ce56eef))
* rework load test scenario for new file upload architecture ([#1072](https://github.com/cds-snc/forms-terraform/issues/1072)) ([5688431](https://github.com/cds-snc/forms-terraform/commit/568843170813989f994cbe1d4f0b67d2fcd326c4))
* upgrade zitadel image to 3.4.0 ([#1074](https://github.com/cds-snc/forms-terraform/issues/1074)) ([b640ec4](https://github.com/cds-snc/forms-terraform/commit/b640ec434f85858e77f60531e5b116d5648ff143))

## [3.37.0](https://github.com/cds-snc/forms-terraform/compare/v3.36.0...v3.37.0) (2025-07-09)


### Features

* add submit-form-server-action-id in AWS System manager for load testing lambda function ([#1052](https://github.com/cds-snc/forms-terraform/issues/1052)) ([c5e150f](https://github.com/cds-snc/forms-terraform/commit/c5e150f5678d7d530c15948abdb984ac0ea509df))
* load test code improvements ([#1057](https://github.com/cds-snc/forms-terraform/issues/1057)) ([0c45278](https://github.com/cds-snc/forms-terraform/commit/0c4527883b4737ffb53bb41306cddec4ea678c9e))
* load testing submission attachments API ([#1051](https://github.com/cds-snc/forms-terraform/issues/1051)) ([0e982d1](https://github.com/cds-snc/forms-terraform/commit/0e982d1007e04cd5c653eddfdd13cf8f2c9e03af))
* output percentiles once load test has completed ([#1055](https://github.com/cds-snc/forms-terraform/issues/1055)) ([e20d044](https://github.com/cds-snc/forms-terraform/commit/e20d044be4963a5740d7206dc3d1edb29f96eee7))


### Bug Fixes

* add missing lambda context information to load test lambda output ([#1054](https://github.com/cds-snc/forms-terraform/issues/1054)) ([f5e0451](https://github.com/cds-snc/forms-terraform/commit/f5e0451aaecb25409f7362d7738dd97834b39023))
* return JSON string with load testing results ([#1053](https://github.com/cds-snc/forms-terraform/issues/1053)) ([f4b22d0](https://github.com/cds-snc/forms-terraform/commit/f4b22d07d1c6188c24c6ea45d0f964a14aaae6f0))
* rework load test lambda payload to comply with Invokust library ([#1060](https://github.com/cds-snc/forms-terraform/issues/1060)) ([97f4f9e](https://github.com/cds-snc/forms-terraform/commit/97f4f9e66ea6340eb5bb480a61dd20a82cdca907))


### Miscellaneous Chores

* **deps:** update all non-major github action dependencies ([#907](https://github.com/cds-snc/forms-terraform/issues/907)) ([92d8bb8](https://github.com/cds-snc/forms-terraform/commit/92d8bb86d4331067aceeda87df7e2d99a8827442))
* **deps:** update vitest monorepo to v3 (major) ([#877](https://github.com/cds-snc/forms-terraform/issues/877)) ([98f77c0](https://github.com/cds-snc/forms-terraform/commit/98f77c0ebad4fabe08af9c0e4ca0db1ca111fff1))
* synced file(s) with cds-snc/site-reliability-engineering ([#1048](https://github.com/cds-snc/forms-terraform/issues/1048)) ([f44754d](https://github.com/cds-snc/forms-terraform/commit/f44754d2bdfc4780b438834c55c0785fe9d07c2b))


### Code Refactoring

* instantiate clients outside of functions ([#1058](https://github.com/cds-snc/forms-terraform/issues/1058)) ([201bd45](https://github.com/cds-snc/forms-terraform/commit/201bd452675e342e6e7c569a691353a2a05163d1))

## [3.36.0](https://github.com/cds-snc/forms-terraform/compare/v3.35.0...v3.36.0) (2025-06-21)


### Features

* add new submission attachments property to Vault ([#1045](https://github.com/cds-snc/forms-terraform/issues/1045)) ([3715727](https://github.com/cds-snc/forms-terraform/commit/37157279841d28506547f5427dec8ca88b086fc7))
* restrict HTTP/1 access to IdP to limited number of paths ([#1035](https://github.com/cds-snc/forms-terraform/issues/1035)) ([2b98379](https://github.com/cds-snc/forms-terraform/commit/2b9837973aebf16e8708d366e99c5389febb5d44))
* submission attachments support for the API ([#1044](https://github.com/cds-snc/forms-terraform/issues/1044)) ([2cb55a8](https://github.com/cds-snc/forms-terraform/commit/2cb55a8a5d8f4756d30d360d5709d9dcc7111484))


### Bug Fixes

* formatting in guard_duty file ([#1047](https://github.com/cds-snc/forms-terraform/issues/1047)) ([0fd3c41](https://github.com/cds-snc/forms-terraform/commit/0fd3c41ddfe56aaaf9ba9e9fd1d090fc20f87f4b))


### Miscellaneous Chores

* Change file scanning engine and change SQS queue types ([#1043](https://github.com/cds-snc/forms-terraform/issues/1043)) ([b8ff37a](https://github.com/cds-snc/forms-terraform/commit/b8ff37a9d00c0798a59253f18aa0b5080b3c806d))
* **deps:** update dependency cryptography to v44 [security] ([#946](https://github.com/cds-snc/forms-terraform/issues/946)) ([a8cfcf1](https://github.com/cds-snc/forms-terraform/commit/a8cfcf1454be2e5169fdf72f4d3b546272c3567a))
* remove unnecessary environment variables ([#1036](https://github.com/cds-snc/forms-terraform/issues/1036)) ([579ceef](https://github.com/cds-snc/forms-terraform/commit/579ceef4588bcc0b43f6f9d7add73e085c6aa92e))
* set reliability lambda concurrency to 150 ([#1041](https://github.com/cds-snc/forms-terraform/issues/1041)) ([dac07b1](https://github.com/cds-snc/forms-terraform/commit/dac07b17f9aed7fa3b14b1f1a548ee9119393b26))
* synced file(s) with cds-snc/site-reliability-engineering ([#924](https://github.com/cds-snc/forms-terraform/issues/924)) ([ae6fffd](https://github.com/cds-snc/forms-terraform/commit/ae6fffd45c6535c3f38124cdcb062224457d7677))

## [3.35.0](https://github.com/cds-snc/forms-terraform/compare/v3.34.0...v3.35.0) (2025-05-30)


### Features

* enable communication between Web App and IdP through PR review environment ([#1039](https://github.com/cds-snc/forms-terraform/issues/1039)) ([a5334b3](https://github.com/cds-snc/forms-terraform/commit/a5334b3abf866963a54c2b0864292faaef9f5003))


### Miscellaneous Chores

* Update API WAF allowed URL paths ([#1040](https://github.com/cds-snc/forms-terraform/issues/1040)) ([08a071d](https://github.com/cds-snc/forms-terraform/commit/08a071debcde3b4487c30fd97272f25e3b21bad3))
* update submission id for response download ([#1032](https://github.com/cds-snc/forms-terraform/issues/1032)) ([371d49c](https://github.com/cds-snc/forms-terraform/commit/371d49c6fc7d7f1f83de3ad6e87fc1bad9e2c0e5))

## [3.34.0](https://github.com/cds-snc/forms-terraform/compare/v3.33.1...v3.34.0) (2025-05-27)


### Features

* adds new environment variables to the API ECS task for new API build in order to enable local communication with Zitadel ([#1024](https://github.com/cds-snc/forms-terraform/issues/1024)) ([370af93](https://github.com/cds-snc/forms-terraform/commit/370af93665a8499bdb995f5239febd4aa8c1b07f))
* enables local communication between Web app and Zitadel ([#1034](https://github.com/cds-snc/forms-terraform/issues/1034)) ([99b9ee3](https://github.com/cds-snc/forms-terraform/commit/99b9ee310fb72d472fd4a607f903b617353524c3))


### Bug Fixes

* API end to end test does not need custom httpAgent to bypass TLS certificate verification ([#1023](https://github.com/cds-snc/forms-terraform/issues/1023)) ([9be405c](https://github.com/cds-snc/forms-terraform/commit/9be405c8d32eab37e457c4731e9ad4a3483ab119))
* opens local communication between API and IdP through security groups ([#1025](https://github.com/cds-snc/forms-terraform/issues/1025)) ([e226349](https://github.com/cds-snc/forms-terraform/commit/e226349dbf6d238ebdd6140341861e595874131d))
* WAF ignore 404 from LB and Dynamic IP Rule ([#1037](https://github.com/cds-snc/forms-terraform/issues/1037)) ([3753660](https://github.com/cds-snc/forms-terraform/commit/3753660ccbe931b368afb547c420b5059f8e28c9))


### Miscellaneous Chores

* change from debug to info level for Zitadel ([#1030](https://github.com/cds-snc/forms-terraform/issues/1030)) ([b2ceedc](https://github.com/cds-snc/forms-terraform/commit/b2ceedc0f59c91a24b4d8846b27c5d0558c27862))
* Change log level to debug and enable Notifcation worker ([#1029](https://github.com/cds-snc/forms-terraform/issues/1029)) ([06b57a8](https://github.com/cds-snc/forms-terraform/commit/06b57a829e39f686c1b082ef00612746890a5b7b))
* disable Zitadel TLS traffic enforcement ([#1022](https://github.com/cds-snc/forms-terraform/issues/1022)) ([b9cacfa](https://github.com/cds-snc/forms-terraform/commit/b9cacfa6dbbb540a5c9fb791f5e55f7200df2dcd))
* Enable file scanning for local development ([#1031](https://github.com/cds-snc/forms-terraform/issues/1031)) ([606b1d3](https://github.com/cds-snc/forms-terraform/commit/606b1d3aa919aa7aae6be50814c77597804d2892))
* increase API end to end test frequency ([#1021](https://github.com/cds-snc/forms-terraform/issues/1021)) ([37ccbe0](https://github.com/cds-snc/forms-terraform/commit/37ccbe08f8f8b223145287c402a70e944ab089d9))
* Modify github release to hold back zitadel update ([#1033](https://github.com/cds-snc/forms-terraform/issues/1033)) ([aea4b59](https://github.com/cds-snc/forms-terraform/commit/aea4b5978cdb751726d7ead7519da3a81e750dbb))
* Tweak to IDP database connection config ([#1026](https://github.com/cds-snc/forms-terraform/issues/1026)) ([9bd7908](https://github.com/cds-snc/forms-terraform/commit/9bd790841a5ed5cbef4e6a4397342f6787100384))
* update all lambdas ([#1019](https://github.com/cds-snc/forms-terraform/issues/1019)) ([5346a33](https://github.com/cds-snc/forms-terraform/commit/5346a336d5b2a929c29ee89d60d7d539ee5e65e7))
* upgrade zitadel image to 3.0.4 ([#1016](https://github.com/cds-snc/forms-terraform/issues/1016)) ([7a88ad3](https://github.com/cds-snc/forms-terraform/commit/7a88ad360d41b16c602a403ad46739130c39e9b6))
* Zitadel config ([#1027](https://github.com/cds-snc/forms-terraform/issues/1027)) ([290a021](https://github.com/cds-snc/forms-terraform/commit/290a021341ba933a092389d0289f244b8272566c))
* Zitadel switch to legacy for notifications ([#1028](https://github.com/cds-snc/forms-terraform/issues/1028)) ([aeaa07e](https://github.com/cds-snc/forms-terraform/commit/aeaa07e045906ee75a61c751b6c5ae2f072bf339))

## [3.33.1](https://github.com/cds-snc/forms-terraform/compare/v3.33.0...v3.33.1) (2025-05-13)


### Bug Fixes

* add api end to end test lambda to list of production lambdas ([#1017](https://github.com/cds-snc/forms-terraform/issues/1017)) ([02d4be3](https://github.com/cds-snc/forms-terraform/commit/02d4be396a4f2e69fdedd2e048207295f58cc930))

## [3.33.0](https://github.com/cds-snc/forms-terraform/compare/v3.32.1...v3.33.0) (2025-05-12)


### Features

* API end to end test ([#1004](https://github.com/cds-snc/forms-terraform/issues/1004)) ([b815a45](https://github.com/cds-snc/forms-terraform/commit/b815a4575e736b06796dfc1086aa70c900337945))


### Bug Fixes

* API end to end test NodeJS app + container was not properly built ([#1011](https://github.com/cds-snc/forms-terraform/issues/1011)) ([075d928](https://github.com/cds-snc/forms-terraform/commit/075d9282975968d19e29d2f2f6261e881d45fc79))
* api end to end test security group can egress to the whole internet ([#1015](https://github.com/cds-snc/forms-terraform/issues/1015)) ([6c23ba5](https://github.com/cds-snc/forms-terraform/commit/6c23ba56077060f749d92bf3da0e5352cb58ca56))
* API end to end test security group is missing connection with private link one ([#1014](https://github.com/cds-snc/forms-terraform/issues/1014)) ([2bcde35](https://github.com/cds-snc/forms-terraform/commit/2bcde35517747fb4c38009f478530470e75e6f1e))
* aurora postgresql version for IdP RDS cluster ([#1013](https://github.com/cds-snc/forms-terraform/issues/1013)) ([62a3ba4](https://github.com/cds-snc/forms-terraform/commit/62a3ba4e15b9595ad2f3b11b3c4b3e6f29a3409d))
* local communication issues between API end to end test lambda and IdP + API services ([#1012](https://github.com/cds-snc/forms-terraform/issues/1012)) ([23ac1d4](https://github.com/cds-snc/forms-terraform/commit/23ac1d475d82a9089eb4c359b1b3441b8862c674))
* missing service discovery resource in development mode ([#1010](https://github.com/cds-snc/forms-terraform/issues/1010)) ([466f79b](https://github.com/cds-snc/forms-terraform/commit/466f79b9bb2b8034a3bf11706b064a9139f665d9))


### Miscellaneous Chores

* Add index for subject tracing ([#1007](https://github.com/cds-snc/forms-terraform/issues/1007)) ([643d7a6](https://github.com/cds-snc/forms-terraform/commit/643d7a6950c21ef3a64990a595d658a1cf9d2afe))

## [3.32.1](https://github.com/cds-snc/forms-terraform/compare/v3.32.0...v3.32.1) (2025-05-06)


### Bug Fixes

* aurora postgresql version ([#1005](https://github.com/cds-snc/forms-terraform/issues/1005)) ([693eff5](https://github.com/cds-snc/forms-terraform/commit/693eff5cda8d0b50cfd0774dcf1974a7ce4dbdee))

## [3.32.0](https://github.com/cds-snc/forms-terraform/compare/v3.31.0...v3.32.0) (2025-05-01)


### Features

* bump healthy host count alarm to SEV1 ([#992](https://github.com/cds-snc/forms-terraform/issues/992)) ([f2a1249](https://github.com/cds-snc/forms-terraform/commit/f2a1249d42974f079df10c883ccf2ca445e2b1e7))


### Bug Fixes

* both unsupported browser and javascript disabled pages are blocked by WAF because of missing HTML extension ([#1000](https://github.com/cds-snc/forms-terraform/issues/1000)) ([a7b8f70](https://github.com/cds-snc/forms-terraform/commit/a7b8f70eb1fcba45c5832245b1bbd584a832c5e3))


### Miscellaneous Chores

* Allow ECS task to access Audit Logs for APP and API ([#1003](https://github.com/cds-snc/forms-terraform/issues/1003)) ([d8f6909](https://github.com/cds-snc/forms-terraform/commit/d8f6909bc7ba65113accddd52a2dfa0ae336ae89))
* switch to CDS Release Bot ([#1002](https://github.com/cds-snc/forms-terraform/issues/1002)) ([0a1062d](https://github.com/cds-snc/forms-terraform/commit/0a1062d055334f5322aaec7134b09f9e2cada642))

## [3.31.0](https://github.com/cds-snc/forms-terraform/compare/v3.30.2...v3.31.0) (2025-04-24)


### Features

* replaced out of country alarm by WAF header injection for detection within the web application ([#996](https://github.com/cds-snc/forms-terraform/issues/996)) ([b056fac](https://github.com/cds-snc/forms-terraform/commit/b056fac26ae40e7ec92acbbf2c45ef82eaa3f124))


### Bug Fixes

* add missing Scan permission on DynamoDB for the API service ([#999](https://github.com/cds-snc/forms-terraform/issues/999)) ([7957d7f](https://github.com/cds-snc/forms-terraform/commit/7957d7ffd27165f8fcbc55eda04049f77be2bfd4))


### Miscellaneous Chores

* forward request to /debug/ready endpoint to IdP HTTP 1 target group ([#991](https://github.com/cds-snc/forms-terraform/issues/991)) ([d5415d2](https://github.com/cds-snc/forms-terraform/commit/d5415d2623ed82b72458f642c9911deff43a28b5))
* Nagware lambda use a single Postgres connector instance ([#998](https://github.com/cds-snc/forms-terraform/issues/998)) ([199d30d](https://github.com/cds-snc/forms-terraform/commit/199d30d14644ca0fa28a81d54b8a0816a9034e15))

## [3.30.2](https://github.com/cds-snc/forms-terraform/compare/v3.30.1...v3.30.2) (2025-04-23)


### Bug Fixes

* Submission Cron Job / Pagination & Ability to Publish Status for Users ([#994](https://github.com/cds-snc/forms-terraform/issues/994)) ([835042c](https://github.com/cds-snc/forms-terraform/commit/835042c5b1a0575a319180145580ca1cf2eecc95))


### Documentation

* Update docs for datalake. ([#988](https://github.com/cds-snc/forms-terraform/issues/988)) ([3467115](https://github.com/cds-snc/forms-terraform/commit/34671154f8ff488e9ff6a3cfa8e09701c3e9673c))

## [3.30.1](https://github.com/cds-snc/forms-terraform/compare/v3.30.0...v3.30.1) (2025-04-14)


### Bug Fixes

* Add a mode toggle for submissions so it can just be done easy peasy. ([#989](https://github.com/cds-snc/forms-terraform/issues/989)) ([6aca153](https://github.com/cds-snc/forms-terraform/commit/6aca153aeb638698d00fbd8fbe41672a2da24c64))


### Miscellaneous Chores

* disable Nagware Slack notifications ([#990](https://github.com/cds-snc/forms-terraform/issues/990)) ([94687e2](https://github.com/cds-snc/forms-terraform/commit/94687e2697d3c3c896eb269f0e9fa22852027d34))
* update connectors package to version 2.0.2 in order to pull Axios 1.8.4 update ([#986](https://github.com/cds-snc/forms-terraform/issues/986)) ([fa5e4dc](https://github.com/cds-snc/forms-terraform/commit/fa5e4dc096cf628d76f8db27518b8d158d838674))

## [3.30.0](https://github.com/cds-snc/forms-terraform/compare/v3.29.0...v3.30.0) (2025-04-07)


### Features

* Add Submissions from cloudwatch to Data Lake ([#978](https://github.com/cds-snc/forms-terraform/issues/978)) ([05bd7d3](https://github.com/cds-snc/forms-terraform/commit/05bd7d3fd635ee65579575993169f38df0f8bda2))
* Create new oidc roles for github actions ([#981](https://github.com/cds-snc/forms-terraform/issues/981)) ([03ba5a6](https://github.com/cds-snc/forms-terraform/commit/03ba5a6fc794e40431ab1bd471004a705c8f3b5a))
* create PR review/Rainbow environment shared resources ([#977](https://github.com/cds-snc/forms-terraform/issues/977)) ([24cdcac](https://github.com/cds-snc/forms-terraform/commit/24cdcac1ef3c2f697dded673140514d1e861af82))
* destroy PR review environment resources that will be shared with Rainbow deployment feature ([#976](https://github.com/cds-snc/forms-terraform/issues/976)) ([fdc8665](https://github.com/cds-snc/forms-terraform/commit/fdc8665b23c5acaf30bbf94d46b7af6eecb99a34))
* enable data lake replication from production ([#980](https://github.com/cds-snc/forms-terraform/issues/980)) ([e6bb913](https://github.com/cds-snc/forms-terraform/commit/e6bb9133f99876de419ddff02d3e159b7163d0c7))
* forms app legacy ECR ([#957](https://github.com/cds-snc/forms-terraform/issues/957)) ([6a3a79a](https://github.com/cds-snc/forms-terraform/commit/6a3a79ab86445726cb01496a0a29619f0f54f353))
* Lambda prisma migration ([#962](https://github.com/cds-snc/forms-terraform/issues/962)) ([3d8a504](https://github.com/cds-snc/forms-terraform/commit/3d8a504aef92b1a85b51d6c238c0710eeaf14a4f))
* Local development using scratch accounts ([#958](https://github.com/cds-snc/forms-terraform/issues/958)) ([40a9919](https://github.com/cds-snc/forms-terraform/commit/40a99195ad8a6bd7fa6510df9775c5e6360f41fb))
* rainbow deployment ([#961](https://github.com/cds-snc/forms-terraform/issues/961)) ([132246a](https://github.com/cds-snc/forms-terraform/commit/132246a1a8c06f8005999781dab4c8de0faf3c52))
* sso login script ([#964](https://github.com/cds-snc/forms-terraform/issues/964)) ([2697bba](https://github.com/cds-snc/forms-terraform/commit/2697bbac5aa8008ccc92971d06a105a50ac76bb5))


### Bug Fixes

* add back auto-approve ([#973](https://github.com/cds-snc/forms-terraform/issues/973)) ([a25e994](https://github.com/cds-snc/forms-terraform/commit/a25e994b65d7f5cef235189fbeffe73c8082e9e4))
* add lambda get function to prisma role ([#983](https://github.com/cds-snc/forms-terraform/issues/983)) ([7b40983](https://github.com/cds-snc/forms-terraform/commit/7b4098315ed92d9d80c92124ed4391fd94861bcc))
* add prisma lambda to filter for build ([#963](https://github.com/cds-snc/forms-terraform/issues/963)) ([ff27fa2](https://github.com/cds-snc/forms-terraform/commit/ff27fa28879b3dd6204432251db475c6e0827522))
* Boost lambda memory ([#984](https://github.com/cds-snc/forms-terraform/issues/984)) ([1d56c40](https://github.com/cds-snc/forms-terraform/commit/1d56c400a05872d7fcd1c3496cbe488f1f289dfe))
* missing permissions to copy S3 object with tags ([#966](https://github.com/cds-snc/forms-terraform/issues/966)) ([997e577](https://github.com/cds-snc/forms-terraform/commit/997e5775bfe53033505af563b4071c3d6018db6a))
* remove old terragrunt flag ([#969](https://github.com/cds-snc/forms-terraform/issues/969)) ([67c718a](https://github.com/cds-snc/forms-terraform/commit/67c718ad2b6117e78580cf06e4435267c4a3935a))
* revert localstack detection when initializing Postgres connector ([#956](https://github.com/cds-snc/forms-terraform/issues/956)) ([5cd34ff](https://github.com/cds-snc/forms-terraform/commit/5cd34ffa3f1b39f38489cb1fece76b7d15e4cc1c))
* skip lambda IAM role creation in scratch account ([#979](https://github.com/cds-snc/forms-terraform/issues/979)) ([6ea93b9](https://github.com/cds-snc/forms-terraform/commit/6ea93b9be09ee9dbfd5c3788792c4fee7ec79426))
* update connect_env to use latest tf and tg version ([#968](https://github.com/cds-snc/forms-terraform/issues/968)) ([710fa86](https://github.com/cds-snc/forms-terraform/commit/710fa86bb2e63d6231ce64b800b72c87b38e39f4))


### Miscellaneous Chores

* add timers to run scripts ([#965](https://github.com/cds-snc/forms-terraform/issues/965)) ([5d95785](https://github.com/cds-snc/forms-terraform/commit/5d95785f7d9ba15dcc7f7461d040da9108fc44a3))
* bump connectors package from v1 to v2 ([#985](https://github.com/cds-snc/forms-terraform/issues/985)) ([84eba3c](https://github.com/cds-snc/forms-terraform/commit/84eba3ce0cd43ea3ae9d41c71993a9ee47152e13))
* hcaptcha prod ([#959](https://github.com/cds-snc/forms-terraform/issues/959)) ([07f6b83](https://github.com/cds-snc/forms-terraform/commit/07f6b83d023cf0ee13cbbf28ebc85a05c0efda88))
* re-enable Staging data replication to Data Lake ([#974](https://github.com/cds-snc/forms-terraform/issues/974)) ([965e67c](https://github.com/cds-snc/forms-terraform/commit/965e67ce4081d521e0c48852fab20f019ac6a453))
* reduce the number of oidc roles created ([#982](https://github.com/cds-snc/forms-terraform/issues/982)) ([8f6e24a](https://github.com/cds-snc/forms-terraform/commit/8f6e24a74e6f937578863126c3304a90bd6f017d))
* script clean up ([#970](https://github.com/cds-snc/forms-terraform/issues/970)) ([5ebe30a](https://github.com/cds-snc/forms-terraform/commit/5ebe30a12894869bc63dafb033b998a59a052e56))
* speed up launch of dev environment ([#967](https://github.com/cds-snc/forms-terraform/issues/967)) ([c1b4919](https://github.com/cds-snc/forms-terraform/commit/c1b4919e9882b343e89a2ff95b1529ccfccb0111))


### Code Refactoring

* leverage new connectors package ([#953](https://github.com/cds-snc/forms-terraform/issues/953)) ([570a7e0](https://github.com/cds-snc/forms-terraform/commit/570a7e027813529cad34938a8db8c93893ec9952))

## [3.29.0](https://github.com/cds-snc/forms-terraform/compare/v3.28.0...v3.29.0) (2025-02-13)


### Features

* Add cross acount policy for ECR in Staging only ([#943](https://github.com/cds-snc/forms-terraform/issues/943)) ([f026963](https://github.com/cds-snc/forms-terraform/commit/f0269635fe44efe62da950e59afab9773d5efcf3))
* add S3 replicate rule to Platform data lake ([#944](https://github.com/cds-snc/forms-terraform/issues/944)) ([a0b34ef](https://github.com/cds-snc/forms-terraform/commit/a0b34ef9ed90e2f8f74c4ce768a10925fd3c7863))
* ecr policy to allow cross acoutn sharing ([#948](https://github.com/cds-snc/forms-terraform/issues/948)) ([b7a810b](https://github.com/cds-snc/forms-terraform/commit/b7a810b31652910b8b5399025d1bed6136afe2bf))
* replicate prod data to the Platform data lake ([#950](https://github.com/cds-snc/forms-terraform/issues/950)) ([b4d0d95](https://github.com/cds-snc/forms-terraform/commit/b4d0d954e86a2315cb7c6f4bc5eb55c22113f056))


### Bug Fixes

* add missing quotes in ecr policy ([#947](https://github.com/cds-snc/forms-terraform/issues/947)) ([5e56fec](https://github.com/cds-snc/forms-terraform/commit/5e56fec086add7ba294345cb887b72b398da2031))


### Miscellaneous Chores

* Add submissionId to handler ([#952](https://github.com/cds-snc/forms-terraform/issues/952)) ([9a8074a](https://github.com/cds-snc/forms-terraform/commit/9a8074a88da417509795aa27b4387f6d9d36303c))
* revert failing ecr policy ([#949](https://github.com/cds-snc/forms-terraform/issues/949)) ([734f2b6](https://github.com/cds-snc/forms-terraform/commit/734f2b6686503bdfe88f01089f6608cc44f868d3))
* temporarily disable data replication to data lake ([#951](https://github.com/cds-snc/forms-terraform/issues/951)) ([58c666e](https://github.com/cds-snc/forms-terraform/commit/58c666e65541f970f58a8b18a2450423ef6b6621))
* Use explicit accounts ids as org id does not work ([#954](https://github.com/cds-snc/forms-terraform/issues/954)) ([fd29a08](https://github.com/cds-snc/forms-terraform/commit/fd29a08fc6fd3d00c69819ae2b59b105b29ef1cf))

## [3.28.0](https://github.com/cds-snc/forms-terraform/compare/v3.27.6...v3.28.0) (2025-02-11)


### Features

* update the processed and historical data paths ([#941](https://github.com/cds-snc/forms-terraform/issues/941)) ([f8d245b](https://github.com/cds-snc/forms-terraform/commit/f8d245b6556eacc8525b8c07cdf5689a522f4fa9))

## [3.27.6](https://github.com/cds-snc/forms-terraform/compare/v3.27.5...v3.27.6) (2025-02-06)


### Miscellaneous Chores

* Add workflows for Glue in Production ([#939](https://github.com/cds-snc/forms-terraform/issues/939)) ([7d85345](https://github.com/cds-snc/forms-terraform/commit/7d853455b12d4433345d2f103a2a4ab8824951cb))
* Adds hCaptcha key setup ([#936](https://github.com/cds-snc/forms-terraform/issues/936)) ([0a6844c](https://github.com/cds-snc/forms-terraform/commit/0a6844c755f93452b6444c90180a45f47aa7587a))

## [3.27.5](https://github.com/cds-snc/forms-terraform/compare/v3.27.4...v3.27.5) (2025-02-06)


### Bug Fixes

* Set output of RDS subnet id to string ([#937](https://github.com/cds-snc/forms-terraform/issues/937)) ([29b33ba](https://github.com/cds-snc/forms-terraform/commit/29b33bae75231ff279a77ad366bbc386eac8083e))


### Miscellaneous Chores

* delete .lock.hcl file when running clean up step ([#933](https://github.com/cds-snc/forms-terraform/issues/933)) ([e6656f6](https://github.com/cds-snc/forms-terraform/commit/e6656f62e82c9404ef3c8c46f45207a06fb2f243))
* IDP waf dynamic Ip now blocks ([#935](https://github.com/cds-snc/forms-terraform/issues/935)) ([40b30f8](https://github.com/cds-snc/forms-terraform/commit/40b30f824009d9c86c883721ecd2d9ccdc837667))
* update terragrunt et al ([#931](https://github.com/cds-snc/forms-terraform/issues/931)) ([3a4e619](https://github.com/cds-snc/forms-terraform/commit/3a4e619e9f0bd45e36ebc1bff85bbbf40625720f))
* Use RDS reader endpoint for non-app use ([#938](https://github.com/cds-snc/forms-terraform/issues/938)) ([8738d66](https://github.com/cds-snc/forms-terraform/commit/8738d6656918d8d9dc7ebec12630a8e4b35408a5))

## [3.27.4](https://github.com/cds-snc/forms-terraform/compare/v3.27.3...v3.27.4) (2025-01-21)


### Miscellaneous Chores

* remove unused Vault Status global secondary index as well as Status property in Vault table ([#903](https://github.com/cds-snc/forms-terraform/issues/903)) ([259c3f8](https://github.com/cds-snc/forms-terraform/commit/259c3f821ee908192ba30f46f62916a291b542d8))
* update waf to take `v[0-9][0-9]` for api server ([#930](https://github.com/cds-snc/forms-terraform/issues/930)) ([e0b4cf1](https://github.com/cds-snc/forms-terraform/commit/e0b4cf1ac1ceb423e84cbe48fc97aef7acc43c1f))

## [3.27.3](https://github.com/cds-snc/forms-terraform/compare/v3.27.2...v3.27.3) (2025-01-17)


### Bug Fixes

* handle undefined answer for dynamic row question type ([#927](https://github.com/cds-snc/forms-terraform/issues/927)) ([d5910be](https://github.com/cds-snc/forms-terraform/commit/d5910bec75f047e8e074669ba71dacc796951a0e))

## [3.27.2](https://github.com/cds-snc/forms-terraform/compare/v3.27.1...v3.27.2) (2025-01-09)


### Bug Fixes

* handle empty string response for checkbox components ([#925](https://github.com/cds-snc/forms-terraform/issues/925)) ([dab2a51](https://github.com/cds-snc/forms-terraform/commit/dab2a5179f247fc49e8b40a61f4254817245bd37))

## [3.27.1](https://github.com/cds-snc/forms-terraform/compare/v3.27.0...v3.27.1) (2024-12-18)


### Bug Fixes

* maintenance page not showing up if Web App target group is not healthy but API one still is ([#919](https://github.com/cds-snc/forms-terraform/issues/919)) ([fcb6940](https://github.com/cds-snc/forms-terraform/commit/fcb6940efa8e7ccfab1e9900a1cf99d34f0e3fc4))


### Miscellaneous Chores

* add reference name to previously created Route53 health checks ([#922](https://github.com/cds-snc/forms-terraform/issues/922)) ([7030647](https://github.com/cds-snc/forms-terraform/commit/703064752a8bf3d8621a77b595c97468b00077f4))
* Update core terraform-modules to 10.2.1 ([#921](https://github.com/cds-snc/forms-terraform/issues/921)) ([c2459d3](https://github.com/cds-snc/forms-terraform/commit/c2459d3a0b59f7c0264e78e85a397e69d773e220))


### Code Refactoring

* replace use of Status with new Status#CreatedAt attribute when requesting Vault items ([#904](https://github.com/cds-snc/forms-terraform/issues/904)) ([3153f5b](https://github.com/cds-snc/forms-terraform/commit/3153f5bc02909e6e62b5fff2bb82aea8673d9a0f))

## [3.27.0](https://github.com/cds-snc/forms-terraform/compare/v3.26.0...v3.27.0) (2024-12-09)


### Features

* Update to latest dynamic IP blocking module ([#892](https://github.com/cds-snc/forms-terraform/issues/892)) ([d14ff31](https://github.com/cds-snc/forms-terraform/commit/d14ff31c704cec2a16375794ab4226a990779596))


### Bug Fixes

* Add egress rule from lambda to db ([#914](https://github.com/cds-snc/forms-terraform/issues/914)) ([de7d49d](https://github.com/cds-snc/forms-terraform/commit/de7d49d2f85d6f61b29270cc4837176356e87cfe))
* Add missing api path check on APP WAF rule ([#901](https://github.com/cds-snc/forms-terraform/issues/901)) ([9adb41d](https://github.com/cds-snc/forms-terraform/commit/9adb41dfaeb2aefecc3f81e2e606df73b229d02d))
* Inverted privatelink rule ([#913](https://github.com/cds-snc/forms-terraform/issues/913)) ([608d401](https://github.com/cds-snc/forms-terraform/commit/608d4016384937505a1d4210d68c12279624ff13))
* Nagware should handle form template with empty name ([#915](https://github.com/cds-snc/forms-terraform/issues/915)) ([c841f3a](https://github.com/cds-snc/forms-terraform/commit/c841f3a331600c547a6806ebda7796ad5cf61838))
* no healthy hosts alarms should treat missing data as breaching ([#918](https://github.com/cds-snc/forms-terraform/issues/918)) ([190752d](https://github.com/cds-snc/forms-terraform/commit/190752d294aefac3467c85f664391d517e2d7ea8))
* RDS serverless v2 Terraform sync ([#911](https://github.com/cds-snc/forms-terraform/issues/911)) ([d632641](https://github.com/cds-snc/forms-terraform/commit/d632641ad25d1e91e9f18aa566995f8527be7c16))
* update api cloudwatch filter to catch logMessage style json ([#902](https://github.com/cds-snc/forms-terraform/issues/902)) ([a5d57da](https://github.com/cds-snc/forms-terraform/commit/a5d57da9522e7b58649c8bb55f9064628d937305))
* WAF rule logic ([#900](https://github.com/cds-snc/forms-terraform/issues/900)) ([11b40f3](https://github.com/cds-snc/forms-terraform/commit/11b40f34be48b7bddf6377fcf6d7f1aca99ebd33))


### Miscellaneous Chores

* Comment out OR statement in WAF for now ([#899](https://github.com/cds-snc/forms-terraform/issues/899)) ([59cc5a9](https://github.com/cds-snc/forms-terraform/commit/59cc5a9327d959b60aeb9644120be7ce0c43bde0))
* Enable dynamic ip block on WAF ([#917](https://github.com/cds-snc/forms-terraform/issues/917)) ([7d9bf12](https://github.com/cds-snc/forms-terraform/commit/7d9bf129f9554b5fa26fc2fbdf016aedf1423024))
* re-enable TF management of rds module ([#916](https://github.com/cds-snc/forms-terraform/issues/916)) ([8111786](https://github.com/cds-snc/forms-terraform/commit/8111786f747a537d026c9c2bde6d30a7bffe64c9))
* remove POST request limit ([#909](https://github.com/cds-snc/forms-terraform/issues/909)) ([0db1847](https://github.com/cds-snc/forms-terraform/commit/0db1847bf07e5d48f5a375503614818f3458ae0c))
* Replace rds data client in reliability and nagware lambdas ([#906](https://github.com/cds-snc/forms-terraform/issues/906)) ([3c0bcff](https://github.com/cds-snc/forms-terraform/commit/3c0bcffbcb1cec2f38f73057bd5064b939ef6cd5))
* Seperate WAF uri checks contexts between API and App ([#896](https://github.com/cds-snc/forms-terraform/issues/896)) ([116af75](https://github.com/cds-snc/forms-terraform/commit/116af75889071cb865d42df86131fa56f3e35927))
* temporarily disable `rds` module plan/apply ([#908](https://github.com/cds-snc/forms-terraform/issues/908)) ([1060361](https://github.com/cds-snc/forms-terraform/commit/106036153e3189eca8c6561caaad4517589e930d))
* Update Lambda network and change RDS Lib in Lambdas ([#912](https://github.com/cds-snc/forms-terraform/issues/912)) ([788b0bc](https://github.com/cds-snc/forms-terraform/commit/788b0bc5a67689e4b36b05db6a73eb1e9837c51b))
* Update terraform, terragrunt,and AWS provider ([#898](https://github.com/cds-snc/forms-terraform/issues/898)) ([287c6d1](https://github.com/cds-snc/forms-terraform/commit/287c6d1df002201b0541220a4fd7c195f8ca78e8))

## [3.26.0](https://github.com/cds-snc/forms-terraform/compare/v3.25.3...v3.26.0) (2024-11-20)


### Features

* add CreatedAt field to Vault CONF# items ([#810](https://github.com/cds-snc/forms-terraform/issues/810)) ([f03ba83](https://github.com/cds-snc/forms-terraform/commit/f03ba83519d9c55432f03bad6cc0cc2851d24784))


### Bug Fixes

* Updates responses to use "-" for no responses ([#893](https://github.com/cds-snc/forms-terraform/issues/893)) ([a54e988](https://github.com/cds-snc/forms-terraform/commit/a54e988e73e9389b98a55dccf98776a99e82f206))

## [3.25.3](https://github.com/cds-snc/forms-terraform/compare/v3.25.2...v3.25.3) (2024-11-19)


### Bug Fixes

* Remove rate limiting WAF on api domain url ([#889](https://github.com/cds-snc/forms-terraform/issues/889)) ([0f92923](https://github.com/cds-snc/forms-terraform/commit/0f92923c9af7199c8582338c9a7337688b295225))


### Miscellaneous Chores

* Setup Next.js server action key ([#887](https://github.com/cds-snc/forms-terraform/issues/887)) ([77bcdb4](https://github.com/cds-snc/forms-terraform/commit/77bcdb418e95714755f077e6ddb3260f40533a7b))

## [3.25.2](https://github.com/cds-snc/forms-terraform/compare/v3.25.1...v3.25.2) (2024-11-06)


### Miscellaneous Chores

* **deps:** update all non-major github action dependencies ([#885](https://github.com/cds-snc/forms-terraform/issues/885)) ([8cca769](https://github.com/cds-snc/forms-terraform/commit/8cca769c825a6e08d842d9abab82787ffadcccbe))
* Update Readme  ([#884](https://github.com/cds-snc/forms-terraform/issues/884)) ([5cb6a59](https://github.com/cds-snc/forms-terraform/commit/5cb6a59698bde99d2b48369b20056ece6a489a8d))

## [3.25.1](https://github.com/cds-snc/forms-terraform/compare/v3.25.0...v3.25.1) (2024-10-31)


### Bug Fixes

* Certain Redis infra features need to be disabled for localstack ([#880](https://github.com/cds-snc/forms-terraform/issues/880)) ([38d69c1](https://github.com/cds-snc/forms-terraform/commit/38d69c150281ff99d8cb4342b906887426250416))


### Miscellaneous Chores

* Remove warn on grant and revoke form access ([#883](https://github.com/cds-snc/forms-terraform/issues/883)) ([d434639](https://github.com/cds-snc/forms-terraform/commit/d43463937c3bd49760ca77d92f405aff19cc8fa0))

## [3.25.0](https://github.com/cds-snc/forms-terraform/compare/v3.24.3...v3.25.0) (2024-10-21)


### Features

* add IdP, API and form submit performance tests ([#853](https://github.com/cds-snc/forms-terraform/issues/853)) ([15c4d56](https://github.com/cds-snc/forms-terraform/commit/15c4d56e786c1bb68719c34b1078bce7dc8b1d96))
* add SSM parameters for the load tests ([#872](https://github.com/cds-snc/forms-terraform/issues/872)) ([b6204ff](https://github.com/cds-snc/forms-terraform/commit/b6204ffbba0c050d9ad6aa7d4b7e0f0eac0ec45a))


### Bug Fixes

* Add missing workflow change for staging terraform plan ([#870](https://github.com/cds-snc/forms-terraform/issues/870)) ([1de10af](https://github.com/cds-snc/forms-terraform/commit/1de10af3fc0c5d6d296e4d17f86a332e14edf05b))
* **deps:** update all minor dependencies ([#516](https://github.com/cds-snc/forms-terraform/issues/516)) ([a493e1c](https://github.com/cds-snc/forms-terraform/commit/a493e1cbdf9e66136583a2add706aa3796af7f49))
* **deps:** update dependency axios to v1.7.4 [security] ([#779](https://github.com/cds-snc/forms-terraform/issues/779)) ([c067222](https://github.com/cds-snc/forms-terraform/commit/c0672227bf1033e59df5da577bc1cdc892fc3783))


### Miscellaneous Chores

* **deps:** update all non-major docker images ([#704](https://github.com/cds-snc/forms-terraform/issues/704)) ([407cb32](https://github.com/cds-snc/forms-terraform/commit/407cb329e573a20aa191fbfb29d83119f5c7608b))
* upgrade ALB to latest recommend SSL policy ([#868](https://github.com/cds-snc/forms-terraform/issues/868)) ([591f3c8](https://github.com/cds-snc/forms-terraform/commit/591f3c813747b6de196ef8a3601b4eb0ffc3a525))

## [3.24.3](https://github.com/cds-snc/forms-terraform/compare/v3.24.2...v3.24.3) (2024-10-15)


### Bug Fixes

* Increase default timeout to Notify ([#867](https://github.com/cds-snc/forms-terraform/issues/867)) ([0316710](https://github.com/cds-snc/forms-terraform/commit/0316710fc5c6e2419750f0e033c955d43af679ec))


### Miscellaneous Chores

* **deps:** update all non-major github action dependencies ([#861](https://github.com/cds-snc/forms-terraform/issues/861)) ([924fd3b](https://github.com/cds-snc/forms-terraform/commit/924fd3bbda1a40c163b7a718b35ed559471a190d))
* **deps:** update all non-major github action dependencies ([#866](https://github.com/cds-snc/forms-terraform/issues/866)) ([b6571e3](https://github.com/cds-snc/forms-terraform/commit/b6571e3b08d9bc13313ec79de7c4b3e52da5a164))
* suppress user OIDC request errors ([#865](https://github.com/cds-snc/forms-terraform/issues/865)) ([9995021](https://github.com/cds-snc/forms-terraform/commit/99950212a2bb42dd3bf3dcdfdb16448ec2d72ec2))
* synced file(s) with cds-snc/site-reliability-engineering ([#863](https://github.com/cds-snc/forms-terraform/issues/863)) ([704ad73](https://github.com/cds-snc/forms-terraform/commit/704ad7347ed90d64aae281bd567fb149d92557d6))

## [3.24.2](https://github.com/cds-snc/forms-terraform/compare/v3.24.1...v3.24.2) (2024-10-07)


### Bug Fixes

* IdP task memory value ([#855](https://github.com/cds-snc/forms-terraform/issues/855)) ([2d43e7b](https://github.com/cds-snc/forms-terraform/commit/2d43e7b567ee7e25101628ad59bd6395aa6424f0))
* Process formattedDate type response ([#862](https://github.com/cds-snc/forms-terraform/issues/862)) ([e56a600](https://github.com/cds-snc/forms-terraform/commit/e56a600756abdf1d786ae459a127bfac0aea5820))
* set database max connection properties ([#859](https://github.com/cds-snc/forms-terraform/issues/859)) ([1675dc1](https://github.com/cds-snc/forms-terraform/commit/1675dc141e61a67aadca54eb9ed7e0e7fb092eeb))

## [3.24.1](https://github.com/cds-snc/forms-terraform/compare/v3.24.0...v3.24.1) (2024-10-01)


### Bug Fixes

* adjust IdP CloudWatch alarm error filter ([#849](https://github.com/cds-snc/forms-terraform/issues/849)) ([7444d25](https://github.com/cds-snc/forms-terraform/commit/7444d258123d0b1dfe7c181c8e0637b5f425bbc0))


### Miscellaneous Chores

* **deps:** update actions/setup-node action to v4.0.4 ([#851](https://github.com/cds-snc/forms-terraform/issues/851)) ([63998b7](https://github.com/cds-snc/forms-terraform/commit/63998b743cfe5d7a61b850953046f02b4d45c2fa))
* synced file(s) with cds-snc/site-reliability-engineering ([#848](https://github.com/cds-snc/forms-terraform/issues/848)) ([b43f0f2](https://github.com/cds-snc/forms-terraform/commit/b43f0f2eb1141bb096055b9ade9f01853b76d8e4))

## [3.24.0](https://github.com/cds-snc/forms-terraform/compare/v3.23.1...v3.24.0) (2024-09-23)


### Features

* add module to manage IPv4 blocklist ([#844](https://github.com/cds-snc/forms-terraform/issues/844)) ([76b0f03](https://github.com/cds-snc/forms-terraform/commit/76b0f036e3288004ca15ad02d426fcae51ad323f))


### Miscellaneous Chores

* Add zitadel key for app ([#847](https://github.com/cds-snc/forms-terraform/issues/847)) ([9c174ad](https://github.com/cds-snc/forms-terraform/commit/9c174ad2e24de873813f9935b207fd0d174866eb))
* remove the `moved` blocks that are no longer needed ([#845](https://github.com/cds-snc/forms-terraform/issues/845)) ([5f70819](https://github.com/cds-snc/forms-terraform/commit/5f70819c81b9db1ded64d4e29bc7427fd6e612f4))

## [3.23.1](https://github.com/cds-snc/forms-terraform/compare/v3.23.0...v3.23.1) (2024-09-23)


### Bug Fixes

* set default OIDC token expiry times ([#834](https://github.com/cds-snc/forms-terraform/issues/834)) ([ffd6e97](https://github.com/cds-snc/forms-terraform/commit/ffd6e9707742a1ba27ecfa1e5ce1b0711de9d230))
* test if Notify Slack log message JSON is valid ([#838](https://github.com/cds-snc/forms-terraform/issues/838)) ([2878a0d](https://github.com/cds-snc/forms-terraform/commit/2878a0d136b581c64845b63fdbe1020ca938a158))
* upgrade `ecs` module to stop task revision flip-flop ([#842](https://github.com/cds-snc/forms-terraform/issues/842)) ([d2b9882](https://github.com/cds-snc/forms-terraform/commit/d2b9882251157f3e3a209590b8c644ded274f666))


### Miscellaneous Chores

* **deps:** update actions/create-github-app-token action to v1.11.0 ([#843](https://github.com/cds-snc/forms-terraform/issues/843)) ([df37373](https://github.com/cds-snc/forms-terraform/commit/df3737352f39d2c8d6798c4a645e41190fb1f1a2))
* downgrade to Zitadel v2.61.1 ([#833](https://github.com/cds-snc/forms-terraform/issues/833)) ([678ebca](https://github.com/cds-snc/forms-terraform/commit/678ebca42f804c58c408d7b9ba909c8ec9bb3d87))
* reduce Zitadel token timeout to 30 mins ([#837](https://github.com/cds-snc/forms-terraform/issues/837)) ([89b31c5](https://github.com/cds-snc/forms-terraform/commit/89b31c54e3c76c50f8adb8124391c8b742e908ba))
* remove IdP and API feature flags ([#841](https://github.com/cds-snc/forms-terraform/issues/841)) ([5003a42](https://github.com/cds-snc/forms-terraform/commit/5003a42f63293cc209f2ae4e3b22212484d4c91e))
* suppress `context canceled` IdP errors ([#836](https://github.com/cds-snc/forms-terraform/issues/836)) ([b5fd220](https://github.com/cds-snc/forms-terraform/commit/b5fd22029fa2ac1dfbbbe6196ff76ac178cd6e16))
* synced file(s) with cds-snc/site-reliability-engineering ([#825](https://github.com/cds-snc/forms-terraform/issues/825)) ([d47d9cf](https://github.com/cds-snc/forms-terraform/commit/d47d9cfa17c4fc1d41d5bb01f4150c38a96416a5))
* synced file(s) with cds-snc/site-reliability-engineering ([#835](https://github.com/cds-snc/forms-terraform/issues/835)) ([8210659](https://github.com/cds-snc/forms-terraform/commit/82106595a875aef2b4c6dcad8ee32060c2dd1196))
* upgrade to Zitadel v2.62.0 ([#832](https://github.com/cds-snc/forms-terraform/issues/832)) ([099a5b2](https://github.com/cds-snc/forms-terraform/commit/099a5b2e58a87d1c389ad0a3864712f26a618bc5))

## [3.23.0](https://github.com/cds-snc/forms-terraform/compare/v3.22.0...v3.23.0) (2024-09-16)


### Features

* API Audit Logs ([#824](https://github.com/cds-snc/forms-terraform/issues/824)) ([401d6b9](https://github.com/cds-snc/forms-terraform/commit/401d6b9a5945a0907f3ae91ed047a76c1007fdca))
* create Forms API OIDC role for releases ([#830](https://github.com/cds-snc/forms-terraform/issues/830)) ([6ded50e](https://github.com/cds-snc/forms-terraform/commit/6ded50efb3c23d286c25bf14210ee92c6c8272d9))


### Miscellaneous Chores

* **deps:** update all non-major github action dependencies ([#828](https://github.com/cds-snc/forms-terraform/issues/828)) ([a3988e8](https://github.com/cds-snc/forms-terraform/commit/a3988e8fbd8d6c34920a6fa3c0139f0cc54abfa0))

## [3.22.0](https://github.com/cds-snc/forms-terraform/compare/v3.21.0...v3.22.0) (2024-09-13)


### Features

* deploy API to prod ([#826](https://github.com/cds-snc/forms-terraform/issues/826)) ([193b470](https://github.com/cds-snc/forms-terraform/commit/193b470a9a43a8b13f29388746ebaf08060ba30d))

## [3.21.0](https://github.com/cds-snc/forms-terraform/compare/v3.20.0...v3.21.0) (2024-09-12)


### Features

* deploy IdP to production ([#822](https://github.com/cds-snc/forms-terraform/issues/822)) ([c8017c7](https://github.com/cds-snc/forms-terraform/commit/c8017c701ab3e3c0d5a64deaeddd3c128923ea3f))

## [3.20.0](https://github.com/cds-snc/forms-terraform/compare/v3.19.0...v3.20.0) (2024-09-12)


### Features

* add IPv4 blocklist rule to App, IdP WAF ACLs ([#821](https://github.com/cds-snc/forms-terraform/issues/821)) ([09210fb](https://github.com/cds-snc/forms-terraform/commit/09210fb062a06cf8d99c8e80f3c68217dd8b17fc))


### Bug Fixes

* add HealthyHostCount alarms to App, IdP, API ([#818](https://github.com/cds-snc/forms-terraform/issues/818)) ([0e2301d](https://github.com/cds-snc/forms-terraform/commit/0e2301d78815ea856a634cbb5aa3d83000c57954))
* remove OK actions from critical alarms ([#819](https://github.com/cds-snc/forms-terraform/issues/819)) ([27de887](https://github.com/cds-snc/forms-terraform/commit/27de887afba0ce8d80a8bceb3fe22048795781c2))
* use maximum CPU/memory stat for alarms ([#820](https://github.com/cds-snc/forms-terraform/issues/820)) ([9e53e16](https://github.com/cds-snc/forms-terraform/commit/9e53e164ce9a498b41695d80223aec82920cd877))


### Miscellaneous Chores

* synced file(s) with cds-snc/site-reliability-engineering ([#814](https://github.com/cds-snc/forms-terraform/issues/814)) ([7cd2407](https://github.com/cds-snc/forms-terraform/commit/7cd24077668f4bf38a0fda09698b68bcc52a15b2))

## [3.19.0](https://github.com/cds-snc/forms-terraform/compare/v3.18.3...v3.19.0) (2024-09-10)


### Features

* add a new GSI to support the API endpoint returning the submission names sorted by creation time ([#799](https://github.com/cds-snc/forms-terraform/issues/799)) ([0e782ab](https://github.com/cds-snc/forms-terraform/commit/0e782ab0ec11fd045b32341850a47251c0c6b20d))
* add ENVIRONMENT_MODE env var to API ECS task ([#797](https://github.com/cds-snc/forms-terraform/issues/797)) ([00176a4](https://github.com/cds-snc/forms-terraform/commit/00176a4c96f7a75c793ee1a5156782730857577d))
* add Freshdesk API key secret to API ECS task ([#795](https://github.com/cds-snc/forms-terraform/issues/795)) ([bfc68e9](https://github.com/cds-snc/forms-terraform/commit/bfc68e98aea6ad7d462bb3729cf96dfb6cc4f391))
* add Redis URL to the API ECS task ([#801](https://github.com/cds-snc/forms-terraform/issues/801)) ([0530fe5](https://github.com/cds-snc/forms-terraform/commit/0530fe5e5ad06fe866390f8dfca14e0387a556b4))
* allow API to access Redis ([#790](https://github.com/cds-snc/forms-terraform/issues/790)) ([e127f66](https://github.com/cds-snc/forms-terraform/commit/e127f66a80d6fab9dfde706c3de039c4e8206e41))
* cache the Nagware overdue response form IDs ([#808](https://github.com/cds-snc/forms-terraform/issues/808)) ([8ef2d6a](https://github.com/cds-snc/forms-terraform/commit/8ef2d6a8bb5f43773870ba05bcb8289b05c3b48b))
* Nagware Lambda connect to Redis ([#807](https://github.com/cds-snc/forms-terraform/issues/807)) ([c57f45b](https://github.com/cds-snc/forms-terraform/commit/c57f45be2c57db37d8329c2caade5b6522d72a7f))
* run Nagware every day ([#811](https://github.com/cds-snc/forms-terraform/issues/811)) ([d87a640](https://github.com/cds-snc/forms-terraform/commit/d87a64016da380ab4da0d21da664c00dcb8197fa))
* use RDS Proxy for IdP database connection pool ([#788](https://github.com/cds-snc/forms-terraform/issues/788)) ([c3f7b7b](https://github.com/cds-snc/forms-terraform/commit/c3f7b7bc4d85fa787c4e2167cd1ccca5c28a211d))


### Bug Fixes

* add missing input variable for sentry api ([#798](https://github.com/cds-snc/forms-terraform/issues/798)) ([337f220](https://github.com/cds-snc/forms-terraform/commit/337f220c21965772b42799d97da31bf70141e887))
* allow API ECS task runtime secret access ([#815](https://github.com/cds-snc/forms-terraform/issues/815)) ([85940c3](https://github.com/cds-snc/forms-terraform/commit/85940c37770598c28d72306bbd09df4ab7b9611a))
* Allow API to access RDS connection url secret ([#813](https://github.com/cds-snc/forms-terraform/issues/813)) ([ea2f71c](https://github.com/cds-snc/forms-terraform/commit/ea2f71c9e5e9fbf2127d22e8c121b1c05513e304))
* API Redis URL add protocol and port ([#802](https://github.com/cds-snc/forms-terraform/issues/802)) ([ab6a87e](https://github.com/cds-snc/forms-terraform/commit/ab6a87eb3e87bd4d65355c02094e8ed402981b8c))
* deploy new IdP image if changes ([#805](https://github.com/cds-snc/forms-terraform/issues/805)) ([921fbc9](https://github.com/cds-snc/forms-terraform/commit/921fbc9299a9dedcc070a6e62b9d49885f4c9dfb))
* ECS task to access to Sentry secret ([#803](https://github.com/cds-snc/forms-terraform/issues/803)) ([3dc3824](https://github.com/cds-snc/forms-terraform/commit/3dc382498d7823edc12dd286d362be24a8ec5639))
* increase blanket WAF ACL rate limit ([#812](https://github.com/cds-snc/forms-terraform/issues/812)) ([c1aca16](https://github.com/cds-snc/forms-terraform/commit/c1aca16e9834a51c9af08a85a5779ed17575543c))


### Miscellaneous Chores

* **deps:** update aws-actions/amazon-ecs-render-task-definition action to v1.5.1 ([#809](https://github.com/cds-snc/forms-terraform/issues/809)) ([83db613](https://github.com/cds-snc/forms-terraform/commit/83db6139362edd302b15c61cc3111e1f034ed052))
* increase memory scaling limit to 25 percent ([#800](https://github.com/cds-snc/forms-terraform/issues/800)) ([7ee82c4](https://github.com/cds-snc/forms-terraform/commit/7ee82c4112ba8b37f8a8cce092f4bf7a3043c201))
* Sentry API key setup ([#796](https://github.com/cds-snc/forms-terraform/issues/796)) ([5e6bb31](https://github.com/cds-snc/forms-terraform/commit/5e6bb3122f6abbe818d1126dba4cd91e559de22a))
* synced file(s) with cds-snc/site-reliability-engineering ([#777](https://github.com/cds-snc/forms-terraform/issues/777)) ([78d2bc9](https://github.com/cds-snc/forms-terraform/commit/78d2bc9df269cca97b91ba05a842f11dab75d47e))
* upgrade Zitadel to v2.55.6 ([#806](https://github.com/cds-snc/forms-terraform/issues/806)) ([b108e32](https://github.com/cds-snc/forms-terraform/commit/b108e327117936929b84814ef840c153d663482f))


### Code Refactoring

* remove axios instance in GCNotifyClient ([#804](https://github.com/cds-snc/forms-terraform/issues/804)) ([6d2a721](https://github.com/cds-snc/forms-terraform/commit/6d2a721e664f90207e8a98b9316e64d402c6427d))
* reword error log for when a GC Notify request times out ([#792](https://github.com/cds-snc/forms-terraform/issues/792)) ([132e992](https://github.com/cds-snc/forms-terraform/commit/132e9924f462bebec3e64272666c84179fb40dfc))

## [3.18.3](https://github.com/cds-snc/forms-terraform/compare/v3.18.2...v3.18.3) (2024-08-27)


### Bug Fixes

* wrong import in Cognito Email Sender lambda function ([#786](https://github.com/cds-snc/forms-terraform/issues/786)) ([f1cfae9](https://github.com/cds-snc/forms-terraform/commit/f1cfae997c84283fda2d8b7239d2bd8a13c71576))

## [3.18.2](https://github.com/cds-snc/forms-terraform/compare/v3.18.1...v3.18.2) (2024-08-22)


### Bug Fixes

* add api missing variables (zitadel domain and app key) ([#781](https://github.com/cds-snc/forms-terraform/issues/781)) ([0d92933](https://github.com/cds-snc/forms-terraform/commit/0d929332552856ec0561647ae566e768b50f9734))
* attach permission to retrieve secrets to API ECS task ([#783](https://github.com/cds-snc/forms-terraform/issues/783)) ([b2d73f8](https://github.com/cds-snc/forms-terraform/commit/b2d73f8582278356710151e85094acd307215340))
* permission to use DynamoDB was not properly set in the ECS task configuration ([#784](https://github.com/cds-snc/forms-terraform/issues/784)) ([ee6c425](https://github.com/cds-snc/forms-terraform/commit/ee6c425f5747cfb291b9cb53189b6b09818f904b))
* permission to use KMS was not properly set in the ECS task configuration ([#785](https://github.com/cds-snc/forms-terraform/issues/785)) ([6101829](https://github.com/cds-snc/forms-terraform/commit/610182938a8c272aa3bc8aa40fa4a982c15940af))

## [3.18.1](https://github.com/cds-snc/forms-terraform/compare/v3.18.0...v3.18.1) (2024-08-13)


### Bug Fixes

* Attach files from fileInputs in a dynamicRow ([#776](https://github.com/cds-snc/forms-terraform/issues/776)) ([b8084a8](https://github.com/cds-snc/forms-terraform/commit/b8084a8bfc00d2b96f90e6a90dc2bb15605dd500))

## [3.18.0](https://github.com/cds-snc/forms-terraform/compare/v3.17.0...v3.18.0) (2024-08-12)


### Features

* add new secrets for Zitadel ([#764](https://github.com/cds-snc/forms-terraform/issues/764)) ([631db20](https://github.com/cds-snc/forms-terraform/commit/631db2041b333b16248da88897ebb1796d62dcb1))


### Bug Fixes

* remove unused secret ([#772](https://github.com/cds-snc/forms-terraform/issues/772)) ([e812b7d](https://github.com/cds-snc/forms-terraform/commit/e812b7d7199273bc3918e9fbf58bb04c23cf1583))
* secret arn output name ([#771](https://github.com/cds-snc/forms-terraform/issues/771)) ([eadcb8a](https://github.com/cds-snc/forms-terraform/commit/eadcb8aad8970f52e6599904a3b25cb054c54b17))
* Secrets vs variable ([#770](https://github.com/cds-snc/forms-terraform/issues/770)) ([34b4da0](https://github.com/cds-snc/forms-terraform/commit/34b4da018585b5b3a8829f75f1d63d80b3fe156c))
* set API service to use latest task def ([#767](https://github.com/cds-snc/forms-terraform/issues/767)) ([769eae9](https://github.com/cds-snc/forms-terraform/commit/769eae96a6fd9f2865caece82fb6193230758a39))


### Miscellaneous Chores

* add alarms for all IdP LB target groups ([#773](https://github.com/cds-snc/forms-terraform/issues/773)) ([cb8768c](https://github.com/cds-snc/forms-terraform/commit/cb8768c559a97eb44b5c92e5267ec62680815c4d))
* add AWS CLI prerequisite to README.md ([#775](https://github.com/cds-snc/forms-terraform/issues/775)) ([0001d46](https://github.com/cds-snc/forms-terraform/commit/0001d46d0f5423148c89786dbbf970661041b15a))
* prepare zitadel variables for production deployment ([#774](https://github.com/cds-snc/forms-terraform/issues/774)) ([1607916](https://github.com/cds-snc/forms-terraform/commit/16079169207262eb5e9c611823dd55c7a4d0822c))
* update IdP DMARC security email ([#769](https://github.com/cds-snc/forms-terraform/issues/769)) ([4a7e047](https://github.com/cds-snc/forms-terraform/commit/4a7e0479a0ccc5852b7dc7062503a614e68d1053))

## [3.17.0](https://github.com/cds-snc/forms-terraform/compare/v3.16.0...v3.17.0) (2024-08-08)


### Features

* add API CloudWatch alarms ([#754](https://github.com/cds-snc/forms-terraform/issues/754)) ([f7d3e38](https://github.com/cds-snc/forms-terraform/commit/f7d3e38af3179a302944971a30c87bce2e9f0aae))
* add HTTP2 IdP target group ([#762](https://github.com/cds-snc/forms-terraform/issues/762)) ([e49bcb6](https://github.com/cds-snc/forms-terraform/commit/e49bcb6f8fbe5787457a1880af1543957992b5a0))
* update IdP WAF to block large requests ([#756](https://github.com/cds-snc/forms-terraform/issues/756)) ([4fae4a4](https://github.com/cds-snc/forms-terraform/commit/4fae4a4f84ca0e8f6749ba47a05df4576884f39f))


### Bug Fixes

* add label match custom rule ([#760](https://github.com/cds-snc/forms-terraform/issues/760)) ([e8a76c8](https://github.com/cds-snc/forms-terraform/commit/e8a76c84ce9419493f4ff9db9fa6ed7bd35be2d4))
* exclude EC2MetaDataSSRF_Body WAF ACL rule ([#759](https://github.com/cds-snc/forms-terraform/issues/759)) ([4dceba4](https://github.com/cds-snc/forms-terraform/commit/4dceba4de51b38fa6d43c8d219c3909ab504698d))
* IdP listener rule for well-known config ([#763](https://github.com/cds-snc/forms-terraform/issues/763)) ([0e0010c](https://github.com/cds-snc/forms-terraform/commit/0e0010cb9a91da666f2e43763e7ec949bfe4c007))
* switch IdP LB protocol to HTTP1 ([#758](https://github.com/cds-snc/forms-terraform/issues/758)) ([2379e06](https://github.com/cds-snc/forms-terraform/commit/2379e06bef5efcd46d5eca6f70a839e0bdd2dbaf))


### Miscellaneous Chores

* add OpenAPI doc route to WAF ([#761](https://github.com/cds-snc/forms-terraform/issues/761)) ([010fcec](https://github.com/cds-snc/forms-terraform/commit/010fcec35ef9067fbcbff92fc434e4985fb964ad))
* added rds_connector_db_password variable to RDS terragrunt.hcl file ([#757](https://github.com/cds-snc/forms-terraform/issues/757)) ([2173fca](https://github.com/cds-snc/forms-terraform/commit/2173fca3607bd889ec83f7e618818439181bae51))
* remove completed `import` blocks ([#755](https://github.com/cds-snc/forms-terraform/issues/755)) ([2170624](https://github.com/cds-snc/forms-terraform/commit/217062440846414622cdf3a555c8f27c091e250f))
* rename ECS API task from form-api to forms-api ([#766](https://github.com/cds-snc/forms-terraform/issues/766)) ([391ff5e](https://github.com/cds-snc/forms-terraform/commit/391ff5e09f319c171c9a15a964b109ccbe3c6248))
* synced file(s) with cds-snc/site-reliability-engineering ([#752](https://github.com/cds-snc/forms-terraform/issues/752)) ([67e6358](https://github.com/cds-snc/forms-terraform/commit/67e6358ecc5b176ec58c1085a3b002288ea614d9))
* upgrade to Release Please v4 ([#765](https://github.com/cds-snc/forms-terraform/issues/765)) ([ae1920e](https://github.com/cds-snc/forms-terraform/commit/ae1920ed6544ef0744350a077e3b3c1a59fa4bd0))

## [3.16.0](https://github.com/cds-snc/forms-terraform/compare/v3.15.0...v3.16.0) (2024-07-29)


### Features

* add API load balancer target group ([#736](https://github.com/cds-snc/forms-terraform/issues/736)) ([7e87c4e](https://github.com/cds-snc/forms-terraform/commit/7e87c4ebc8917ba5d16e208fd0c733bd117892ea))
* add read-only user for RDS connector ([#751](https://github.com/cds-snc/forms-terraform/issues/751)) ([0a3a853](https://github.com/cds-snc/forms-terraform/commit/0a3a853e0140df5ed8105764dbfa468a44bbf41f))
* deploy API ECS service in Staging ([#746](https://github.com/cds-snc/forms-terraform/issues/746)) ([64cd26d](https://github.com/cds-snc/forms-terraform/commit/64cd26df20999078de8c2aa007bda8b288001d40))
* Enable Athena Federated Query for RDS ([#745](https://github.com/cds-snc/forms-terraform/issues/745)) ([133145d](https://github.com/cds-snc/forms-terraform/commit/133145d49b6f95017ee3ba00b04fe53e4d863e93))


### Bug Fixes

* add API paths to WAF and fix healthcheck ([#747](https://github.com/cds-snc/forms-terraform/issues/747)) ([907c469](https://github.com/cds-snc/forms-terraform/commit/907c46944659345190e17974476018fb967728d5))
* Athena-DynamoDB connector policy ([#741](https://github.com/cds-snc/forms-terraform/issues/741)) ([dea7b19](https://github.com/cds-snc/forms-terraform/commit/dea7b19e430f7750f91f679e33c2473cc2dca858))
* combine API valid paths with app ([#748](https://github.com/cds-snc/forms-terraform/issues/748)) ([0185313](https://github.com/cds-snc/forms-terraform/commit/018531332b236726903c7c56861c58840df304df))
* create API certificate validation resource ([#744](https://github.com/cds-snc/forms-terraform/issues/744)) ([b4fb494](https://github.com/cds-snc/forms-terraform/commit/b4fb4941c82f039564b11cb660810b455350bfaa))
* create dedicated security group for connector ([#749](https://github.com/cds-snc/forms-terraform/issues/749)) ([a883778](https://github.com/cds-snc/forms-terraform/commit/a88377811e4ce2776710eb78dcc4f34694d517e0))
* downgrade local AWS provider ([#743](https://github.com/cds-snc/forms-terraform/issues/743)) ([bb92b87](https://github.com/cds-snc/forms-terraform/commit/bb92b87d0184f3355a2f4f115b6e69a5d73b6b99))
* S3 egress from the connector ([#750](https://github.com/cds-snc/forms-terraform/issues/750)) ([4d17823](https://github.com/cds-snc/forms-terraform/commit/4d1782341adadc3e06081d49fdb3a44162d0a638))

## [3.15.0](https://github.com/cds-snc/forms-terraform/compare/v3.14.1...v3.15.0) (2024-07-23)


### Features

* add API ECS service to the Forms cluster ([#734](https://github.com/cds-snc/forms-terraform/issues/734)) ([62d1753](https://github.com/cds-snc/forms-terraform/commit/62d17539f23ab03f40f3d3942989bd1db201d881))


### Bug Fixes

* block invalid `host` requests to the IdP ([#732](https://github.com/cds-snc/forms-terraform/issues/732)) ([7ad863d](https://github.com/cds-snc/forms-terraform/commit/7ad863d62db68bf1f0efccb041c88eacd2bbae80))
* convert LB security rules to standalone ([#740](https://github.com/cds-snc/forms-terraform/issues/740)) ([443fe06](https://github.com/cds-snc/forms-terraform/commit/443fe0684a08ecb0c02e68e8faf7d045e4243ef3))
* terraform script for athena-dynamodb ([#738](https://github.com/cds-snc/forms-terraform/issues/738)) ([0d16981](https://github.com/cds-snc/forms-terraform/commit/0d169819b755ff599764aef5190580104f9d9868))
* Use a custom policy for the dynamodb-lambda connector (allows access to AuditLog only) ([#731](https://github.com/cds-snc/forms-terraform/issues/731)) ([089f27d](https://github.com/cds-snc/forms-terraform/commit/089f27d8009458be3f216a73a446a07e6ff4e239))


### Miscellaneous Chores

* upgrade to latest Terraform and Terragrunt ([#735](https://github.com/cds-snc/forms-terraform/issues/735)) ([c21f697](https://github.com/cds-snc/forms-terraform/commit/c21f697c631ab3b4d82e853e3202f99193e395c1))
* upgrade to latest Terraform AWS provider ([#739](https://github.com/cds-snc/forms-terraform/issues/739)) ([981e82f](https://github.com/cds-snc/forms-terraform/commit/981e82f1437c5a844785241d96426ecbd76e2623))

## [3.14.1](https://github.com/cds-snc/forms-terraform/compare/v3.14.0...v3.14.1) (2024-07-18)


### Bug Fixes

* `alarm` module apply when `idp` not enabled ([#728](https://github.com/cds-snc/forms-terraform/issues/728)) ([e48896e](https://github.com/cds-snc/forms-terraform/commit/e48896e7637ec6c97dfea72dc9bbf70889733985))
* response archiver lambda will ignore confirmation code entries in the DynamoDB Vault table when scanning for items ([#730](https://github.com/cds-snc/forms-terraform/issues/730)) ([dbd7242](https://github.com/cds-snc/forms-terraform/commit/dbd7242fbd5beb173c257a1e1fbcedf8c08e2bde))

## [3.14.0](https://github.com/cds-snc/forms-terraform/compare/v3.13.0...v3.14.0) (2024-07-16)


### Features

* add IdP CloudWatch alarms ([#720](https://github.com/cds-snc/forms-terraform/issues/720)) ([f2696eb](https://github.com/cds-snc/forms-terraform/commit/f2696eb3fb480a92fe943e384ba6c6b775a1c4f4))
* Enable Amazon Athena to communicate with DynamoDB ([#723](https://github.com/cds-snc/forms-terraform/issues/723)) ([188824d](https://github.com/cds-snc/forms-terraform/commit/188824d2930dfb38329a20f5126f0992cd947daa))


### Bug Fixes

* Change the Archive Index key projection back to All ([#727](https://github.com/cds-snc/forms-terraform/issues/727)) ([4cdccf5](https://github.com/cds-snc/forms-terraform/commit/4cdccf5fd0b5185ea7e568fcf6c8815303f4a186))
* Updates global indexes to only project needed keys ([#725](https://github.com/cds-snc/forms-terraform/issues/725)) ([78ef137](https://github.com/cds-snc/forms-terraform/commit/78ef137cb7fb89bd076da24491c262769ee50024))


### Miscellaneous Chores

* **deps:** update all non-major github action dependencies ([#721](https://github.com/cds-snc/forms-terraform/issues/721)) ([aa42dae](https://github.com/cds-snc/forms-terraform/commit/aa42dae6dd650e52cf415618d4d4097caed13eb8))
* switch from using GSIs to Scan operations for both the response archiver and the nagware lambda functions ([#726](https://github.com/cds-snc/forms-terraform/issues/726)) ([c09caba](https://github.com/cds-snc/forms-terraform/commit/c09cabaa08176d05d5d34d057a4b48f243ed768d))
* synced file(s) with cds-snc/site-reliability-engineering ([#722](https://github.com/cds-snc/forms-terraform/issues/722)) ([605faef](https://github.com/cds-snc/forms-terraform/commit/605faef6ff1d157581d7ded4e2add58f0c38e607))

## [3.13.0](https://github.com/cds-snc/forms-terraform/compare/v3.12.0...v3.13.0) (2024-07-05)


### Features

* increase the number of form viewer tasks in prod ([#717](https://github.com/cds-snc/forms-terraform/issues/717)) ([0a252de](https://github.com/cds-snc/forms-terraform/commit/0a252def72117fc0f3e0526f49c324754d6b680b))


### Bug Fixes

* scale Staging to multiple ECS tasks ([#719](https://github.com/cds-snc/forms-terraform/issues/719)) ([2e45c8b](https://github.com/cds-snc/forms-terraform/commit/2e45c8b9a5759b8640a92119dee4576928b531a1))

## [3.12.0](https://github.com/cds-snc/forms-terraform/compare/v3.11.1...v3.12.0) (2024-07-04)


### Features

* add IdP Staging Terraform plan/apply steps ([#714](https://github.com/cds-snc/forms-terraform/issues/714)) ([c3f3958](https://github.com/cds-snc/forms-terraform/commit/c3f395857e5f391811f72d38aee247e48505fada))
* add module for Zitadel IdP infrastructure ([#708](https://github.com/cds-snc/forms-terraform/issues/708)) ([c6835b2](https://github.com/cds-snc/forms-terraform/commit/c6835b296cdbf088f9b5ddb8c6001475c4dad57c))
* add SPF, DKIM and DMARC DNS records ([#716](https://github.com/cds-snc/forms-terraform/issues/716)) ([e6b9641](https://github.com/cds-snc/forms-terraform/commit/e6b9641bc39ae534b6568d6b7e75e3aed416f136))
* send IdP emails using SES SMTP server ([#715](https://github.com/cds-snc/forms-terraform/issues/715)) ([f1150e7](https://github.com/cds-snc/forms-terraform/commit/f1150e776751aefa89bdc98241a57af1b8050413))


### Bug Fixes

* fix overdue response url ([#712](https://github.com/cds-snc/forms-terraform/issues/712)) ([b109fd5](https://github.com/cds-snc/forms-terraform/commit/b109fd51744c67b6d1670e037ecc6bd23e76099f))


### Miscellaneous Chores

* synced file(s) with cds-snc/site-reliability-engineering ([#707](https://github.com/cds-snc/forms-terraform/issues/707)) ([324cea1](https://github.com/cds-snc/forms-terraform/commit/324cea120c27dced4612c2d901990c362777154e))

## [3.11.1](https://github.com/cds-snc/forms-terraform/compare/v3.11.0...v3.11.1) (2024-06-27)


### Bug Fixes

* ECS task definition constant change on TF plan ([#709](https://github.com/cds-snc/forms-terraform/issues/709)) ([20e0a2e](https://github.com/cds-snc/forms-terraform/commit/20e0a2ef6e56c63dd1fe641c7620e3ed9838390a))

## [3.11.0](https://github.com/cds-snc/forms-terraform/compare/v3.10.2...v3.11.0) (2024-06-24)


### Features

* add CloudWatch Lambda function invocation alarms ([#706](https://github.com/cds-snc/forms-terraform/issues/706)) ([24a6cd6](https://github.com/cds-snc/forms-terraform/commit/24a6cd64f693287f4f82d1fee5a8e3ac5ab70212))
* health check alarm for submission lambda invocations ([#703](https://github.com/cds-snc/forms-terraform/issues/703)) ([4795366](https://github.com/cds-snc/forms-terraform/commit/47953660088469dd72c380c3393227f747d2cc83))


### Bug Fixes

* switch dashboard to log insight graphs ([#702](https://github.com/cds-snc/forms-terraform/issues/702)) ([5d741df](https://github.com/cds-snc/forms-terraform/commit/5d741dff1514cb5e2fac3b8084f79da8d0a6dab0))


### Miscellaneous Chores

* **deps:** update actions/checkout action to v4.1.7 ([#705](https://github.com/cds-snc/forms-terraform/issues/705)) ([77f33c4](https://github.com/cds-snc/forms-terraform/commit/77f33c44abe7c4b0ea456ca5830e30c35a2a3b47))
* solidify lambda functions matrix definition using a configuration file where we list functions that need to be deployed in production ([#699](https://github.com/cds-snc/forms-terraform/issues/699)) ([4ea0a7f](https://github.com/cds-snc/forms-terraform/commit/4ea0a7f886e77dd4fcc4813b22ef66a2362867bb))
* synced file(s) with cds-snc/site-reliability-engineering ([#693](https://github.com/cds-snc/forms-terraform/issues/693)) ([7f26d0e](https://github.com/cds-snc/forms-terraform/commit/7f26d0e3ff17f1d180f2cd627555e544a3e2fac4))

## [3.10.2](https://github.com/cds-snc/forms-terraform/compare/v3.10.1...v3.10.2) (2024-06-18)


### Bug Fixes

* remove custom health check metrics ([#698](https://github.com/cds-snc/forms-terraform/issues/698)) ([cbd6fac](https://github.com/cds-snc/forms-terraform/commit/cbd6facc5e6de5b6c79c75bd460370cc6433b921))


### Miscellaneous Chores

* remove `forms-terraform-apply-release` OIDC role ([#696](https://github.com/cds-snc/forms-terraform/issues/696)) ([69bb7e1](https://github.com/cds-snc/forms-terraform/commit/69bb7e1817c15a1be063923919ba68157e9f7849))

## [3.10.1](https://github.com/cds-snc/forms-terraform/compare/v3.10.0...v3.10.1) (2024-06-18)


### Bug Fixes

* use correct IAM role for TF apply ([#694](https://github.com/cds-snc/forms-terraform/issues/694)) ([d32fecd](https://github.com/cds-snc/forms-terraform/commit/d32fecd507de6c0b5bee799aeda6e139b5911425))

## [3.10.0](https://github.com/cds-snc/forms-terraform/compare/v3.9.4...v3.10.0) (2024-06-17)


### Features

* add CloudWatch metrics for Lambda behaviour ([#683](https://github.com/cds-snc/forms-terraform/issues/683)) ([489db64](https://github.com/cds-snc/forms-terraform/commit/489db64b8f409abd58aa74712a78cb7e7178d76b))
* add form submission health check metrics ([#681](https://github.com/cds-snc/forms-terraform/issues/681)) ([182e920](https://github.com/cds-snc/forms-terraform/commit/182e920835b6bd5b878461cdce4a004732a5e426))
* add health dashboard sections ([#692](https://github.com/cds-snc/forms-terraform/issues/692)) ([142e41d](https://github.com/cds-snc/forms-terraform/commit/142e41d352005b299e03921b181d043cb22eccd0))
* add system health dashboard ([#688](https://github.com/cds-snc/forms-terraform/issues/688)) ([74b810f](https://github.com/cds-snc/forms-terraform/commit/74b810fc543d2bf021d05b2c3f34ad2e68bc4427))
* add workflow to catch release of reverted tags ([#684](https://github.com/cds-snc/forms-terraform/issues/684)) ([bde87ea](https://github.com/cds-snc/forms-terraform/commit/bde87eabad0a4d107181d9ee3bab03d5cc1b6a88))
* connects new healthchecks logs from web app in GC Forms healtcheck dashboard ([#689](https://github.com/cds-snc/forms-terraform/issues/689)) ([f908efd](https://github.com/cds-snc/forms-terraform/commit/f908efd61061ee0f4e0a916a89c4d9d730702fba))
* simplify production release reverts ([#678](https://github.com/cds-snc/forms-terraform/issues/678)) ([f8af121](https://github.com/cds-snc/forms-terraform/commit/f8af1217b81b8a8a690f9f4527321da83be71160))


### Bug Fixes

* Athena load balancer create table query ([#679](https://github.com/cds-snc/forms-terraform/issues/679)) ([140a250](https://github.com/cds-snc/forms-terraform/commit/140a250c42dadeac7de4f574809ae761376d147c))
* checkout code for update lambda workflow step ([#685](https://github.com/cds-snc/forms-terraform/issues/685)) ([944fdf8](https://github.com/cds-snc/forms-terraform/commit/944fdf81fd24c408729344b1967d328f7a95e3a3))
* healthchecks dashboard layout is broken ([#690](https://github.com/cds-snc/forms-terraform/issues/690)) ([e45dff3](https://github.com/cds-snc/forms-terraform/commit/e45dff37b10add9ba8507cbc0a736f346e7e82c8))


### Miscellaneous Chores

* **deps:** update actions/checkout action to v4 ([#686](https://github.com/cds-snc/forms-terraform/issues/686)) ([a3bdd69](https://github.com/cds-snc/forms-terraform/commit/a3bdd69f071e3ec9015cd220a85054ddfddad7c6))
* **deps:** update actions/github-script action to v7 ([#687](https://github.com/cds-snc/forms-terraform/issues/687)) ([a7f1bc4](https://github.com/cds-snc/forms-terraform/commit/a7f1bc480f0e990e0c32327ef358bfc2adf5c063))
* **deps:** update all non-major docker images ([#636](https://github.com/cds-snc/forms-terraform/issues/636)) ([2ac8525](https://github.com/cds-snc/forms-terraform/commit/2ac8525e6ca6b9f1690b3b0ceb8410fb3b56d2c8))
* **deps:** update all non-major github action dependencies ([#549](https://github.com/cds-snc/forms-terraform/issues/549)) ([554e8b6](https://github.com/cds-snc/forms-terraform/commit/554e8b69827c7c4a7c6560ae93637b7a4ae90645))
* **deps:** update localstack/localstack docker digest to c7a01ee ([#691](https://github.com/cds-snc/forms-terraform/issues/691)) ([2f73044](https://github.com/cds-snc/forms-terraform/commit/2f73044c7c321332c5f519945caaa0194f0c67b2))
* synced file(s) with cds-snc/site-reliability-engineering ([#665](https://github.com/cds-snc/forms-terraform/issues/665)) ([a671f77](https://github.com/cds-snc/forms-terraform/commit/a671f7738bfd384b9449dc4f026ee0bed33cc941))
* update codeowners to protect version.txt ([#682](https://github.com/cds-snc/forms-terraform/issues/682)) ([7098c54](https://github.com/cds-snc/forms-terraform/commit/7098c54e8a091aa06e4ec326913706fdc814cf71))

## [3.9.4](https://github.com/cds-snc/forms-terraform/compare/v3.9.3...v3.9.4) (2024-06-04)


### Bug Fixes

* remove use of `always()` in the TF apply jobs ([#672](https://github.com/cds-snc/forms-terraform/issues/672)) ([01d12fa](https://github.com/cds-snc/forms-terraform/commit/01d12fa7068553e40206df28060dcac3f2b5a7e3))

## [3.9.3](https://github.com/cds-snc/forms-terraform/compare/v3.9.2...v3.9.3) (2024-06-03)


### Bug Fixes

* remove load-testing lambda deployment from apply production workflow ([#675](https://github.com/cds-snc/forms-terraform/issues/675)) ([62a7e26](https://github.com/cds-snc/forms-terraform/commit/62a7e26504376185176d8f022e9216fd5e934b13))


### Miscellaneous Chores

* add more information to the error message we get when failing to save a submission ([#673](https://github.com/cds-snc/forms-terraform/issues/673)) ([1265b9c](https://github.com/cds-snc/forms-terraform/commit/1265b9cef12ca48bc1e9f7c0b694407586800976))
* fix Lambda deployment issue with Localstack ([#676](https://github.com/cds-snc/forms-terraform/issues/676)) ([860136b](https://github.com/cds-snc/forms-terraform/commit/860136b614f968e1d3f2d81042133f56a1a9f8d0))

## [3.9.2](https://github.com/cds-snc/forms-terraform/compare/v3.9.1...v3.9.2) (2024-05-30)


### Bug Fixes

* Remove CSRF regex pattern from WAF out-of-country rule ([#671](https://github.com/cds-snc/forms-terraform/issues/671)) ([6e98154](https://github.com/cds-snc/forms-terraform/commit/6e981540fcf1e93d6f7e2c04c4d6b1f0b0ca6755))


### Miscellaneous Chores

* use static array of lambda name when deploying to production ([#669](https://github.com/cds-snc/forms-terraform/issues/669)) ([15baf0b](https://github.com/cds-snc/forms-terraform/commit/15baf0b2a178ef933e63d4b2f5e2978dcc0a5af3))

## [3.9.1](https://github.com/cds-snc/forms-terraform/compare/v3.9.0...v3.9.1) (2024-05-30)


### Bug Fixes

* deployment issue in production ([#668](https://github.com/cds-snc/forms-terraform/issues/668)) ([64f08d8](https://github.com/cds-snc/forms-terraform/commit/64f08d879d88357cf9835c53cb7e674a05890b39))
* production deployment issue ([#666](https://github.com/cds-snc/forms-terraform/issues/666)) ([35361dd](https://github.com/cds-snc/forms-terraform/commit/35361dddb695b9d323c6e8421a880916f2860bf0))

## [3.9.0](https://github.com/cds-snc/forms-terraform/compare/v3.8.5...v3.9.0) (2024-05-17)


### Features

* add TF_VAR check and conventional commit lint workflows ([#663](https://github.com/cds-snc/forms-terraform/issues/663)) ([bf44015](https://github.com/cds-snc/forms-terraform/commit/bf4401501858e352494e35c3fecae8cd153082e6))


### Bug Fixes

* include the mfa endpoint for WAF detection ([0a3baea](https://github.com/cds-snc/forms-terraform/commit/0a3baea9eb149d27982ccf112473034ba7d2e77f))
* missing runs on property in Github workflow ([#647](https://github.com/cds-snc/forms-terraform/issues/647)) ([94b3e2f](https://github.com/cds-snc/forms-terraform/commit/94b3e2ff5f2a88bf545eba2a9869934d39d27afd))
* modify the load balancer endpoint so it works with both the pre-app router and the new app router ([7a16224](https://github.com/cds-snc/forms-terraform/commit/7a16224864a83f8b7fea7a168b1e19248d2e56b2))
* notify slack lambda function had missing scripts in package.json ([#660](https://github.com/cds-snc/forms-terraform/issues/660)) ([db9f8cd](https://github.com/cds-snc/forms-terraform/commit/db9f8cd2e1005c1752c2e1fd1af8943c418b0592))
* Update Notify error handling across lambdas ([#651](https://github.com/cds-snc/forms-terraform/issues/651)) ([de189e2](https://github.com/cds-snc/forms-terraform/commit/de189e2c587cb936dcfbae3f28b446f858268a75))
* wrong job dependency name in Github Workflow ([#648](https://github.com/cds-snc/forms-terraform/issues/648)) ([342ecb1](https://github.com/cds-snc/forms-terraform/commit/342ecb11dced01fd831d27fefa013d6b877817c8))


### Miscellaneous Chores

* add permission for ECS task to call legacy submission Lambda function name ([#643](https://github.com/cds-snc/forms-terraform/issues/643)) ([66f98b9](https://github.com/cds-snc/forms-terraform/commit/66f98b92e41c52d0c2651fd11e9914d4cbc5517d))
* added description in all package.json files ([#649](https://github.com/cds-snc/forms-terraform/issues/649)) ([2b7ea5c](https://github.com/cds-snc/forms-terraform/commit/2b7ea5cbaa21b71d8c786f6511342fdfd28a7683))
* added test-lambda-code job to Github workflow ([#658](https://github.com/cds-snc/forms-terraform/issues/658)) ([87c2939](https://github.com/cds-snc/forms-terraform/commit/87c29391328a9c6555df69155d4c0312b6f6c50a))
* adjust WAF rules ([e9a3b8a](https://github.com/cds-snc/forms-terraform/commit/e9a3b8af5c1cfebce59001d50f39b8e169e3fb49))
* Disable OpsGenie alerting for non-production environment ([72fc8cb](https://github.com/cds-snc/forms-terraform/commit/72fc8cbdf3a92b71781bd6d33095e7cbf4554c1d))
* Github workflow deployment script not working as intended ([#655](https://github.com/cds-snc/forms-terraform/issues/655)) ([f6d16cf](https://github.com/cds-snc/forms-terraform/commit/f6d16cf9e9eac1559e10b095072cc2fc4b4c1e06))
* sanitize GitHub workflow logs ([e7e9537](https://github.com/cds-snc/forms-terraform/commit/e7e953751fc5bc905b22bcb37bf4d1c483ee8a6c))
* wait for lambdas images to be ready to use before applying Terraform modules ([#650](https://github.com/cds-snc/forms-terraform/issues/650)) ([3ca2993](https://github.com/cds-snc/forms-terraform/commit/3ca2993cac9cfaa02b7c62574a1b449bb09576cd))


### Code Refactoring

* convert Lambda code from S3 binary object to ECR container image ([#626](https://github.com/cds-snc/forms-terraform/issues/626)) ([524d68f](https://github.com/cds-snc/forms-terraform/commit/524d68f8f6d58e3a9601ff17e08438f6c0ce9bdc))

## [3.8.5](https://github.com/cds-snc/forms-terraform/compare/v3.8.4...v3.8.5) (2024-04-30)


### Miscellaneous Chores

* set force_destroy to true on Lambda code bucket in preparation for the Lambda containerization upgrade which will delete this bucket ([#641](https://github.com/cds-snc/forms-terraform/issues/641)) ([a20e4cb](https://github.com/cds-snc/forms-terraform/commit/a20e4cb7c6d5c04815e7c1a2c848ec59535301b3))

## [3.8.4](https://github.com/cds-snc/forms-terraform/compare/v3.8.3...v3.8.4) (2024-04-23)


### Bug Fixes

* update name of Notify callback token TF variable ([#639](https://github.com/cds-snc/forms-terraform/issues/639)) ([269ac5a](https://github.com/cds-snc/forms-terraform/commit/269ac5a6d2c6922e65f587094855bd195e17fc42))

## [3.8.3](https://github.com/cds-snc/forms-terraform/compare/v3.8.2...v3.8.3) (2024-04-22)


### Bug Fixes

* changed TTL field type from String to Number in ReliabilityQueue DynamoDB table ([#637](https://github.com/cds-snc/forms-terraform/issues/637)) ([868fa43](https://github.com/cds-snc/forms-terraform/commit/868fa435282ede065daf0b794c6b18602e59bc12))

## [3.8.2](https://github.com/cds-snc/forms-terraform/compare/v3.8.1...v3.8.2) (2024-04-18)


### Miscellaneous Chores

* **deps:** update all non-major docker images ([#500](https://github.com/cds-snc/forms-terraform/issues/500)) ([dc47785](https://github.com/cds-snc/forms-terraform/commit/dc477857612899c0c3e1df49856a6563a9d6706a))

## [3.8.1](https://github.com/cds-snc/forms-terraform/compare/v3.8.0...v3.8.1) (2024-04-16)


### Bug Fixes

* Do not try to handle non form types ([#631](https://github.com/cds-snc/forms-terraform/issues/631)) ([ea6b3fb](https://github.com/cds-snc/forms-terraform/commit/ea6b3fb4aadf4c92677d5998385c49509332d696))

## [3.8.0](https://github.com/cds-snc/forms-terraform/compare/v3.7.2...v3.8.0) (2024-04-16)


### Features

* deploy redis and postgresql in localstack ([#620](https://github.com/cds-snc/forms-terraform/issues/620)) ([20e0fc1](https://github.com/cds-snc/forms-terraform/commit/20e0fc12be3789102a537b8ea8217c8dd64b99fb))


### Bug Fixes

* Add missing component (combobox / searchable list) for email responses ([4cbd734](https://github.com/cds-snc/forms-terraform/commit/4cbd734700ca36f804e80ddc2bc4b6b0ca884efa))

## [3.7.2](https://github.com/cds-snc/forms-terraform/compare/v3.7.1...v3.7.2) (2024-03-26)


### Miscellaneous Chores

* synced file(s) with cds-snc/site-reliability-engineering ([#555](https://github.com/cds-snc/forms-terraform/issues/555)) ([bfd81fe](https://github.com/cds-snc/forms-terraform/commit/bfd81fef0c4875d16cd6a90f9b865fdcf8de67a4))
* synced file(s) with cds-snc/site-reliability-engineering ([#621](https://github.com/cds-snc/forms-terraform/issues/621)) ([dd097d1](https://github.com/cds-snc/forms-terraform/commit/dd097d1f5ef894b246cdd9be8cd1caf7100d2cea))

## [3.7.1](https://github.com/cds-snc/forms-terraform/compare/v3.7.0...v3.7.1) (2024-03-15)


### Bug Fixes

* async issue with lambda notification logic ([#616](https://github.com/cds-snc/forms-terraform/issues/616)) ([a344cc1](https://github.com/cds-snc/forms-terraform/commit/a344cc1483b9d3a75a808786bcb7bc38c833addc))
* the alarm monitoring for 'unhealthyhost' wasn't working properly ([#614](https://github.com/cds-snc/forms-terraform/issues/614)) ([4309971](https://github.com/cds-snc/forms-terraform/commit/43099710b7b06268c84440262b4ac12180defffb))


### Code Refactoring

* lambda that notifies slack and opsgenie ([#609](https://github.com/cds-snc/forms-terraform/issues/609)) ([ba562d3](https://github.com/cds-snc/forms-terraform/commit/ba562d3e790cdd39f4a8f94c19b418eae2e69de2))

## [3.7.0](https://github.com/cds-snc/forms-terraform/compare/v3.6.0...v3.7.0) (2024-02-29)


### Features

* enable file scanning on Vault S3 bucket ([#611](https://github.com/cds-snc/forms-terraform/issues/611)) ([a44318c](https://github.com/cds-snc/forms-terraform/commit/a44318ca35a03c7484fb82d6b29f615dffcd66a3))


### Bug Fixes

* cloudwatch alarm configuration for unhealthy host ([#604](https://github.com/cds-snc/forms-terraform/issues/604)) ([dbdbba1](https://github.com/cds-snc/forms-terraform/commit/dbdbba11c84a19d0ea521ba3bb341a2df4009c97))


### Miscellaneous Chores

* Rename next auth url in preperation for next auth upgrade ([f16e080](https://github.com/cds-snc/forms-terraform/commit/f16e080571b73e6f9800ae3ad69670fb93bf1701))

## [3.6.0](https://github.com/cds-snc/forms-terraform/compare/v3.5.2...v3.6.0) (2024-02-27)


### Features

* Audit Log Archiver ([e06658f](https://github.com/cds-snc/forms-terraform/commit/e06658fa580a6fd28768c0bf010a1c2447bf78b4))
* send critical/error events to OpsGenie ([#596](https://github.com/cds-snc/forms-terraform/issues/596)) ([1281b1c](https://github.com/cds-snc/forms-terraform/commit/1281b1c9c602150862ab64a8ccbd0720346039c9))


### Bug Fixes

* add a way of unit testing lambda quickly and fix the lowercase logical error ([#600](https://github.com/cds-snc/forms-terraform/issues/600)) ([4b733d7](https://github.com/cds-snc/forms-terraform/commit/4b733d79905dc103b1cd8cc3a6b7d0ad6bd45ad9))
* add missing subscription filter to audit logs archiver lambda logs ([#597](https://github.com/cds-snc/forms-terraform/issues/597)) ([0def180](https://github.com/cds-snc/forms-terraform/commit/0def180c743fc911db9f1b4ed64ee6051961c0dd))
* missing permissions for the audit logs archiver lambda to access S3 bucket ([#601](https://github.com/cds-snc/forms-terraform/issues/601)) ([05ce856](https://github.com/cds-snc/forms-terraform/commit/05ce8562238d9cf5052041154a03bff35f5c1e25))

## [3.5.2](https://github.com/cds-snc/forms-terraform/compare/v3.5.1...v3.5.2) (2024-02-08)


### Bug Fixes

* deployment issue due to audit logs TTL resource block that is not needed anymore ([#594](https://github.com/cds-snc/forms-terraform/issues/594)) ([9cd9098](https://github.com/cds-snc/forms-terraform/commit/9cd90985919521cd71ef3d4ef5c8bb4786ffeb21))
* nagware lambda trigger CRON definition is incorrect ([#595](https://github.com/cds-snc/forms-terraform/issues/595)) ([c7513ff](https://github.com/cds-snc/forms-terraform/commit/c7513ff45b58cb320bc51bdb8ce519fd4fe1dc2b))


### Miscellaneous Chores

* create env file that gets automatically loaded when we start the infra in Localstack ([#592](https://github.com/cds-snc/forms-terraform/issues/592)) ([b28c633](https://github.com/cds-snc/forms-terraform/commit/b28c63390802eeeaa92653a87842bde8010dbbb0))
* reduce number of Nagware emails and Slack notifications ([#591](https://github.com/cds-snc/forms-terraform/issues/591)) ([655061a](https://github.com/cds-snc/forms-terraform/commit/655061a1ef52b5708556a4a057162af605cb7071))

## [3.5.1](https://github.com/cds-snc/forms-terraform/compare/v3.5.0...v3.5.1) (2024-01-29)


### Bug Fixes

* ECS service autoscaling target ([#587](https://github.com/cds-snc/forms-terraform/issues/587)) ([fb3d104](https://github.com/cds-snc/forms-terraform/commit/fb3d104d08f7d39e1267b81c37781938e3b3979d))
* load test env vars and test file ([#588](https://github.com/cds-snc/forms-terraform/issues/588)) ([9748d19](https://github.com/cds-snc/forms-terraform/commit/9748d19a52527a8ea1bb605c1ec3c23f0a8d70d4))


### Miscellaneous Chores

* disable TTL for Audit logs DynamoDB table ([#589](https://github.com/cds-snc/forms-terraform/issues/589)) ([04ecac3](https://github.com/cds-snc/forms-terraform/commit/04ecac3f69a0f4231d3c60faea6fdc6004a6c9b9))
* remove production imports ([#585](https://github.com/cds-snc/forms-terraform/issues/585)) ([91b9278](https://github.com/cds-snc/forms-terraform/commit/91b9278bd1dd28adf4732c89933bdc215852563a))

## [3.5.0](https://github.com/cds-snc/forms-terraform/compare/v3.4.0...v3.5.0) (2024-01-25)


### Features

* add new cloudwatch alarm and waf rule for Cognito login outside Canada ([#558](https://github.com/cds-snc/forms-terraform/issues/558)) ([d23a252](https://github.com/cds-snc/forms-terraform/commit/d23a252ce155a95889cfb553237f5c33cbb88cd4))
* disable health check until maintenance mode implementation is finalized ([#538](https://github.com/cds-snc/forms-terraform/issues/538)) ([41c7d0a](https://github.com/cds-snc/forms-terraform/commit/41c7d0adc9c25c87445c22654e466e4f65a5520c))
* enable deletion protection on all DynamoDB tables ([#580](https://github.com/cds-snc/forms-terraform/issues/580)) ([62a00aa](https://github.com/cds-snc/forms-terraform/commit/62a00aa294ff34fcd110eb73f8b5c928f537b8b1))
* implement maintenance page design ([#544](https://github.com/cds-snc/forms-terraform/issues/544)) ([418b71a](https://github.com/cds-snc/forms-terraform/commit/418b71a131dfaa1e585057b8d3994cb832333ea0))
* OIDC roles for GitHub workflows ([#568](https://github.com/cds-snc/forms-terraform/issues/568)) ([3840ad9](https://github.com/cds-snc/forms-terraform/commit/3840ad9afa6e7843fd3784bb6994dd31c4f37899))
* redirect to static maintenance web page when in maintenance mode or service is down ([#530](https://github.com/cds-snc/forms-terraform/issues/530)) ([a99ccbe](https://github.com/cds-snc/forms-terraform/commit/a99ccbe4b5e286fe64d4cdb8a9b697386fb8ebfb))
* send notification on Slack when a timeout is detected in the lambda logs ([#581](https://github.com/cds-snc/forms-terraform/issues/581)) ([d200b33](https://github.com/cds-snc/forms-terraform/commit/d200b3336deb6c47f1f57f3e109d73414ab35e73))


### Bug Fixes

* acl not required with bucket ownership controls ([#570](https://github.com/cds-snc/forms-terraform/issues/570)) ([1e31ae7](https://github.com/cds-snc/forms-terraform/commit/1e31ae70915a6b289f7326bb05848ab052c3cca4))
* Check for localstack or AWS env ([#547](https://github.com/cds-snc/forms-terraform/issues/547)) ([f0e15b2](https://github.com/cds-snc/forms-terraform/commit/f0e15b2fa1ac815a73b9c597be489f2592994151))
* **deps:** update dependency axios to v1 [security] ([#531](https://github.com/cds-snc/forms-terraform/issues/531)) ([9860d8e](https://github.com/cds-snc/forms-terraform/commit/9860d8e603a90e14f3941bdcc0f7a1f7a90e001d))
* ecs force deployment option ([#573](https://github.com/cds-snc/forms-terraform/issues/573)) ([2d0e004](https://github.com/cds-snc/forms-terraform/commit/2d0e004f5bd2287dace2b94ae131db18cfe14052))
* enable code signing on Vault data integrity check lambda ([#548](https://github.com/cds-snc/forms-terraform/issues/548)) ([50e1edc](https://github.com/cds-snc/forms-terraform/commit/50e1edcac419b52d75ae5e902afb55b25b6c9539))
* GC Notify API Key is not properly passed to Nagware and Reliability lambdas ([#553](https://github.com/cds-snc/forms-terraform/issues/553)) ([0c9bfaa](https://github.com/cds-snc/forms-terraform/commit/0c9bfaa7edda59d57a62893ac41464f14c2519a4))
* GitHub workflow OIDC role claims ([#575](https://github.com/cds-snc/forms-terraform/issues/575)) ([bee2a0a](https://github.com/cds-snc/forms-terraform/commit/bee2a0afc63e64ce9126af1a8bf73e942ee7bf90))
* import pg package was not properly done in Nagware lambda ([#554](https://github.com/cds-snc/forms-terraform/issues/554)) ([58fdc66](https://github.com/cds-snc/forms-terraform/commit/58fdc6699e2d99fe7ff18b0c45a19a37bf932372))
* initialization of NotifyClient is not working because of the way we pass the API key ([#576](https://github.com/cds-snc/forms-terraform/issues/576)) ([bd1904e](https://github.com/cds-snc/forms-terraform/commit/bd1904e7e882fc9049d4f09612277dc1b025fe34))
* intergrity alarm ([#542](https://github.com/cds-snc/forms-terraform/issues/542)) ([7440068](https://github.com/cds-snc/forms-terraform/commit/744006881b7823586cecd42b58c9825de39812ae))
* maintenance mode deployment issue ([#533](https://github.com/cds-snc/forms-terraform/issues/533)) ([a0ff418](https://github.com/cds-snc/forms-terraform/commit/a0ff4188c60481cf83c55e09bd29a070ce465706))
* maintenance mode deployment issues second try ([#534](https://github.com/cds-snc/forms-terraform/issues/534)) ([35f59eb](https://github.com/cds-snc/forms-terraform/commit/35f59ebc78fe1c2653eec8ddc821538378508a38))
* maintenance mode WAF rules to allow for new page resources to be loaded ([#550](https://github.com/cds-snc/forms-terraform/issues/550)) ([98cbf18](https://github.com/cds-snc/forms-terraform/commit/98cbf18f4b2314be858885ea3d06d7b4d1beb8bd))
* Missed an S3 ACL on previous PR ([#572](https://github.com/cds-snc/forms-terraform/issues/572)) ([783c8bc](https://github.com/cds-snc/forms-terraform/commit/783c8bc6a63f40b458fbf4a458f332e2ea61164b))
* missing aliases in Cloudfront distribution ([#540](https://github.com/cds-snc/forms-terraform/issues/540)) ([6f95764](https://github.com/cds-snc/forms-terraform/commit/6f95764fa7ace9c49ef0892c8e9106d61564a5e7))
* missing provider in WAF regex pattern set ([#552](https://github.com/cds-snc/forms-terraform/issues/552)) ([44ddbad](https://github.com/cds-snc/forms-terraform/commit/44ddbad42e08db111d9170148adfa77b7704d339))
* missing provider in waf rule ([#537](https://github.com/cds-snc/forms-terraform/issues/537)) ([6926dc3](https://github.com/cds-snc/forms-terraform/commit/6926dc391e93f73a646d8ee0f64dee7219923679))
* missing WAF rule and certificate. Health check now targets load balancer DNS ([#535](https://github.com/cds-snc/forms-terraform/issues/535)) ([85b8ea5](https://github.com/cds-snc/forms-terraform/commit/85b8ea5eec4c1d1a2d0b6fb56292553e61f42eab))
* PR review OIDC role for VPC lambda deploys ([#578](https://github.com/cds-snc/forms-terraform/issues/578)) ([e4c8376](https://github.com/cds-snc/forms-terraform/commit/e4c8376b4be9764f7fa8871de5888c98693b58f4))
* revert certificate changes including ELB DNS ([#536](https://github.com/cds-snc/forms-terraform/issues/536)) ([a4e41a1](https://github.com/cds-snc/forms-terraform/commit/a4e41a13667d1300a4b3745857aaebeffce0f4cc))
* rework response archiver lambda ([#577](https://github.com/cds-snc/forms-terraform/issues/577)) ([e5da375](https://github.com/cds-snc/forms-terraform/commit/e5da375343e12f47398deeffaa5fced6bd599ffb))
* split Staging/Prod use of Scan Files service ([#569](https://github.com/cds-snc/forms-terraform/issues/569)) ([d043405](https://github.com/cds-snc/forms-terraform/commit/d04340553ecc02ff54dcb5b1d96d659276fa8f62))
* update Terragrunt mock values to fix TF plan ([#583](https://github.com/cds-snc/forms-terraform/issues/583)) ([26e4374](https://github.com/cds-snc/forms-terraform/commit/26e4374594907fee4e4f9e316a201ce1a56bd5c5))
* update to README file, adjust iterator age alarm threshold and fix to vault data integrity check local lambda test script ([#525](https://github.com/cds-snc/forms-terraform/issues/525)) ([0761ad0](https://github.com/cds-snc/forms-terraform/commit/0761ad05cc89bafa0739bf3443e79e84c959872a))
* WAF rule for maintenance mode not having proper scope ([#551](https://github.com/cds-snc/forms-terraform/issues/551)) ([f90bddc](https://github.com/cds-snc/forms-terraform/commit/f90bddcece444a85d77e507fb6e7f6cbd75f5d27))


### Miscellaneous Chores

* AWS Provider upgrade ([#556](https://github.com/cds-snc/forms-terraform/issues/556)) ([1d6273c](https://github.com/cds-snc/forms-terraform/commit/1d6273c1b2c01260adce7fb09055be348a6c124c))
* create production `import.tf` file ([#584](https://github.com/cds-snc/forms-terraform/issues/584)) ([9d3b92a](https://github.com/cds-snc/forms-terraform/commit/9d3b92a39236ae3516def0a0119df7cfbbe43369))
* created local '.github/workflows/backstage-catalog-helper.yml' from remote 'tools/sre_file_sync/backstage-catalog-helper.yml' ([#520](https://github.com/cds-snc/forms-terraform/issues/520)) ([c4f5f0d](https://github.com/cds-snc/forms-terraform/commit/c4f5f0d24b6265a0d9499d5c44037976fa490a3a))
* **deps:** update all non-major github action dependencies ([#512](https://github.com/cds-snc/forms-terraform/issues/512)) ([75bc194](https://github.com/cds-snc/forms-terraform/commit/75bc194e4192ac5dcb31a578f765f16722c792e8))
* reorganization of infrastructure as code for better local development ([#532](https://github.com/cds-snc/forms-terraform/issues/532)) ([6f84917](https://github.com/cds-snc/forms-terraform/commit/6f849171fd1eab91207a769e7cbb00ed7bb8ea0a))
* update email with sign off language rather than confirm language ([#541](https://github.com/cds-snc/forms-terraform/issues/541)) ([64158be](https://github.com/cds-snc/forms-terraform/commit/64158be13e27e9f1bef1e540a8642048171c72dc))
* Update README.md ([#506](https://github.com/cds-snc/forms-terraform/issues/506)) ([00ee9ca](https://github.com/cds-snc/forms-terraform/commit/00ee9ca6126fac2753b1d6ad87f52d080cfabdf8))

## [3.4.0](https://github.com/cds-snc/forms-terraform/compare/v3.3.1...v3.4.0) (2023-10-25)


### Features

* addition of canada.ca domain ([#515](https://github.com/cds-snc/forms-terraform/issues/515)) ([9c32551](https://github.com/cds-snc/forms-terraform/commit/9c3255128de31d0a9665d41078a93604cbba0f9d))


### Bug Fixes

* ACM cert not being recreated on domain name addition ([#518](https://github.com/cds-snc/forms-terraform/issues/518)) ([2ba215d](https://github.com/cds-snc/forms-terraform/commit/2ba215d4750037d9d7993e6dff4bd76283b621f6))
* handle duplicate log events ([#511](https://github.com/cds-snc/forms-terraform/issues/511)) ([e8de8d6](https://github.com/cds-snc/forms-terraform/commit/e8de8d6a02a900fedde274c3de3f8f8d19818882))
* site verification files allowed path were not properly included in regex ([#510](https://github.com/cds-snc/forms-terraform/issues/510)) ([30a9c8b](https://github.com/cds-snc/forms-terraform/commit/30a9c8bc7c9dacf6d05be80a03ae1d661abb7fc2))
* temporarily remove additional domain names ([#519](https://github.com/cds-snc/forms-terraform/issues/519)) ([5e5a50f](https://github.com/cds-snc/forms-terraform/commit/5e5a50f6fa6e13a6d7babe48df10d7ccce58b8a8))


### Miscellaneous Chores

* allow path to verification files for search engines tool ([#509](https://github.com/cds-snc/forms-terraform/issues/509)) ([2fba19c](https://github.com/cds-snc/forms-terraform/commit/2fba19c6fa2cbd374735986e0aa6ca17b8ea1f70))
* **deps:** update all non-major github action dependencies ([#501](https://github.com/cds-snc/forms-terraform/issues/501)) ([c9c3b84](https://github.com/cds-snc/forms-terraform/commit/c9c3b84684ad894e52186ae706b026f0eb9dae01))
* synced file(s) with cds-snc/site-reliability-engineering ([#508](https://github.com/cds-snc/forms-terraform/issues/508)) ([14f249d](https://github.com/cds-snc/forms-terraform/commit/14f249d508d35c5d22302454d95093aecc22a38c))

## [3.3.1](https://github.com/cds-snc/forms-terraform/compare/v3.3.0...v3.3.1) (2023-09-25)


### Miscellaneous Chores

* Add release manifest code owners ([#499](https://github.com/cds-snc/forms-terraform/issues/499)) ([d63e8a2](https://github.com/cds-snc/forms-terraform/commit/d63e8a22a174119248bb33728d006aba5c456426))
* synced file(s) with cds-snc/site-reliability-engineering ([#498](https://github.com/cds-snc/forms-terraform/issues/498)) ([9a93c2f](https://github.com/cds-snc/forms-terraform/commit/9a93c2f70ba3dffa206e53a977aa36219d147e04))

## [3.3.0](https://github.com/cds-snc/forms-terraform/compare/v3.2.1...v3.3.0) (2023-09-19)


### Features

* Add freskdesk API key ([d038c81](https://github.com/cds-snc/forms-terraform/commit/d038c81cff37bbe814bb08539ceb520dad5f93f6))
* notify Slack if Terraform apply fails ([#485](https://github.com/cds-snc/forms-terraform/issues/485)) ([45487c7](https://github.com/cds-snc/forms-terraform/commit/45487c76ff3d415fc587f6964adfe02df7cde3ea))


### Bug Fixes

* Add missing freshdesk api key to ecs task ([d8a96ac](https://github.com/cds-snc/forms-terraform/commit/d8a96acdc8d5b5c02b04c65a8cbde10df80f2fcd))
* format of TF workflow Slack webhook URL ([#496](https://github.com/cds-snc/forms-terraform/issues/496)) ([4bb5ca2](https://github.com/cds-snc/forms-terraform/commit/4bb5ca28a715635cfc6226255a5ff31f654531e6))
* Github action logic for release-generator ([#479](https://github.com/cds-snc/forms-terraform/issues/479)) ([dbb3a77](https://github.com/cds-snc/forms-terraform/commit/dbb3a777ca4f8955e01bac19487787732c81847e))
* IAM permission for freshdesk secret ([f22ee82](https://github.com/cds-snc/forms-terraform/commit/f22ee828ee9dfcd25c89e441ef6e4699c1ce92c1))
* release generator token step ([#495](https://github.com/cds-snc/forms-terraform/issues/495)) ([ae47a64](https://github.com/cds-snc/forms-terraform/commit/ae47a64aa5c306ff7ceea94b2b457591f605eeef))
* set target Slack channel for notification ([#487](https://github.com/cds-snc/forms-terraform/issues/487)) ([fee609c](https://github.com/cds-snc/forms-terraform/commit/fee609c764697c166d2782af63f7fc463e55b4de))


### Miscellaneous Chores

* **deps:** lock file maintenance ([#467](https://github.com/cds-snc/forms-terraform/issues/467)) ([d9329d5](https://github.com/cds-snc/forms-terraform/commit/d9329d54dc698df1c333c98d35b90a4f5d1ef297))
* **deps:** update all non-major docker images ([#465](https://github.com/cds-snc/forms-terraform/issues/465)) ([1766d88](https://github.com/cds-snc/forms-terraform/commit/1766d88be28d308995d75748714c924786d7aa77))
* **deps:** update all non-major docker images ([#488](https://github.com/cds-snc/forms-terraform/issues/488)) ([1e3d5c3](https://github.com/cds-snc/forms-terraform/commit/1e3d5c3991a9e30e5efb34b9e5bf194354fd075b))
* **deps:** update all non-major github action dependencies ([#466](https://github.com/cds-snc/forms-terraform/issues/466)) ([38611b1](https://github.com/cds-snc/forms-terraform/commit/38611b19818ec546ef48bae048126b17475963b2))
* **deps:** update all non-major github action dependencies ([#472](https://github.com/cds-snc/forms-terraform/issues/472)) ([fb2c43c](https://github.com/cds-snc/forms-terraform/commit/fb2c43cfa4ae93e5fb7d7672e1ea3f9c8ca76c6c))
* **deps:** update aws-actions/configure-aws-credentials digest to fbaaea8 ([#489](https://github.com/cds-snc/forms-terraform/issues/489)) ([f0f7f6b](https://github.com/cds-snc/forms-terraform/commit/f0f7f6bbea8ac408673403fddc9c7b33cc6aec46))
* release generator ([#475](https://github.com/cds-snc/forms-terraform/issues/475)) ([31e1b98](https://github.com/cds-snc/forms-terraform/commit/31e1b98729488e5e594bc77d0f180521a516b62c))
* release generator fix ([#484](https://github.com/cds-snc/forms-terraform/issues/484)) ([661cf9a](https://github.com/cds-snc/forms-terraform/commit/661cf9a1f7aaf1bb3a8f9de0f05a680185ebb8e4))
* synced file(s) with cds-snc/site-reliability-engineering ([#468](https://github.com/cds-snc/forms-terraform/issues/468)) ([563f2af](https://github.com/cds-snc/forms-terraform/commit/563f2afb069b06c793914c1f2efef72eda23436b))
* synced file(s) with cds-snc/site-reliability-engineering ([#490](https://github.com/cds-snc/forms-terraform/issues/490)) ([74cc135](https://github.com/cds-snc/forms-terraform/commit/74cc135e2233e3e6a663c60e7e3e01c1da0afd16))
* synced local '.github/workflows/ossf-scorecard.yml' with remote 'tools/sre_file_sync/ossf-scorecard.yml' ([#470](https://github.com/cds-snc/forms-terraform/issues/470)) ([4565dcf](https://github.com/cds-snc/forms-terraform/commit/4565dcf1af1f905f3940f5a3f0148bfc23e81161))
* synced local '.github/workflows/ossf-scorecard.yml' with remote 'tools/sre_file_sync/ossf-scorecard.yml' ([#486](https://github.com/cds-snc/forms-terraform/issues/486)) ([8b3eee3](https://github.com/cds-snc/forms-terraform/commit/8b3eee37ae163b5671dae8b4f6603307cc83976f))
* upgrade python image ([#471](https://github.com/cds-snc/forms-terraform/issues/471)) ([e75ef9b](https://github.com/cds-snc/forms-terraform/commit/e75ef9ba9805001bf956f0bf3beca3a872777ff4))
* use GitHub app token with release-please ([#491](https://github.com/cds-snc/forms-terraform/issues/491)) ([92f10eb](https://github.com/cds-snc/forms-terraform/commit/92f10eb282cf3ad3f3345b61e05f840210f5394a))


### Code Refactoring

* split out security group rules from inline ([6eaee25](https://github.com/cds-snc/forms-terraform/commit/6eaee251077a2706c83009e32eb8a96ce968f08a))
