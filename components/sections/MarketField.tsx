import { SectionAtmosphere } from "@/components/visual/SectionAtmosphere";
import { fetchMarketRows } from "@/lib/markets";

import { MarketFieldReveal } from "./MarketFieldReveal";
import styles from "./MarketField.module.scss";

const HEADLINE_WORDS = ["Live", "market", "context"] as const;

const nfUsd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
});

const nfCap = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  compactDisplay: "short",
  maximumFractionDigits: 1,
});

const nfPct = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
});

function formatUsd(value: number | null): string {
  if (value == null || Number.isNaN(value)) return "—";
  return nfUsd.format(value);
}

function formatPct(value: number | null): string {
  if (value == null || Number.isNaN(value)) return "—";
  return nfPct.format(value / 100);
}

function formatCap(value: number | null): string {
  if (value == null || Number.isNaN(value)) return "—";
  return nfCap.format(value);
}

export async function MarketField() {
  let rows;

  try {
    rows = await fetchMarketRows();
  } catch {
    rows = null;
  }

  return (
    <section id="market-field" className={styles.section} aria-labelledby="market-title">
      <SectionAtmosphere variant="cyan" bleedTop="tight" bleedBottom="tight" />
      <MarketFieldReveal>
        <div className={styles.shell}>
          <div className={styles.intro} data-market-intro>
            <p className={styles.overline} data-market-overline>
              Market Field
            </p>
            <h2 id="market-title" className={styles.headline}>
              {HEADLINE_WORDS.map((word, i) => (
                <span key={`${word}-${i}`} className={styles.headlineWord} data-market-word>
                  {word}
                  {i < HEADLINE_WORDS.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </h2>
            <p className={styles.attribution} data-market-lead>
              Prices refresh from a public market data feed on a short cadence.
              This view is read-only—it is not trading, custody, or settlement.
            </p>
            <span className={styles.introRule} aria-hidden data-market-rule />
          </div>
          {rows?.length ? (
            <div className={styles.panel} data-market-panel>
              <div className={styles.tableScroll}>
                <table className={`${styles.table} mono`}>
                  <thead>
                    <tr>
                      <th scope="col">Asset</th>
                      <th scope="col">Symbol</th>
                      <th scope="col">Price USD</th>
                      <th scope="col">Δ 24h</th>
                      <th scope="col">Market cap</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((asset) => (
                      <tr key={asset.id} data-market-row>
                        <td className={styles.asset}>{asset.name}</td>
                        <td className={styles.symbol}>{asset.symbol.toUpperCase()}</td>
                        <td>{formatUsd(asset.priceUsd)}</td>
                        <td
                          className={
                            (asset.change24hPercent ?? 0) >= 0
                              ? styles.positive
                              : styles.negative
                          }
                        >
                          {formatPct(asset.change24hPercent)}
                        </td>
                        <td>{formatCap(asset.marketCapUsd)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className={styles.panel} data-market-panel>
              <div role="alert" className={styles.error}>
                <p className={styles.errorTitle}>Unable to load market data.</p>
                <p className={styles.errorBody}>
                  Try again shortly—heavy demand can briefly slow public data feeds.
                </p>
              </div>
            </div>
          )}
        </div>
      </MarketFieldReveal>
    </section>
  );
}
