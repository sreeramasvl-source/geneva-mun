import React, { useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';
import config from '../config/conferenceConfig.json';

const MAP_WIDTH = 780;
const MAP_HEIGHT = 400;
const GENEVA_COORDS = [6.1432, 46.2044];

export default function PowersMap({ onNavigate }) {
  const [selectedId, setSelectedId] = useState(config.powers[0].id);

  const powersById = useMemo(() => {
    const map = {};
    config.powers.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, []);

  const { countries, pathGenerator, genevaPoint } = useMemo(() => {
    const geo = feature(worldAtlas, worldAtlas.objects.countries);
    // Exclude Antarctica (010) for a tighter editorial map framing
    const filtered = {
      ...geo,
      features: geo.features.filter((f) => String(f.id) !== '010')
    };
    const projection = geoNaturalEarth1().fitExtent(
      [
        [10, 14],
        [MAP_WIDTH - 10, MAP_HEIGHT - 12]
      ],
      filtered
    );
    return {
      countries: filtered.features,
      pathGenerator: geoPath(projection),
      genevaPoint: projection(GENEVA_COORDS)
    };
  }, []);

  const selected = powersById[selectedId] || config.powers[0];

  return (
    <div className="powers-layout">
      <div className="powers-map-wrap">
        <svg
          className="powers-map-svg"
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          role="img"
          aria-label="World map highlighting the United States, China, Russia, the United Kingdom, France, and India"
        >
          <g>
            {countries.map((f) => {
              const id = String(f.id);
              const power = powersById[id];
              const isSelected = id === selectedId;
              const d = pathGenerator(f);
              if (!d) return null;

              if (power) {
                return (
                  <path
                    key={id}
                    d={d}
                    className={`map-country map-country--power ${isSelected ? 'map-country--selected' : ''}`}
                    onClick={() => setSelectedId(id)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Select ${power.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(id);
                      }
                    }}
                  >
                    <title>{power.name}</title>
                  </path>
                );
              }

              return <path key={id} d={d} className="map-country" />;
            })}
          </g>

          {genevaPoint && (
            <g transform={`translate(${genevaPoint[0]}, ${genevaPoint[1]})`}>
              <circle r="3.4" fill="#faf6ee" stroke="#6b1d2a" strokeWidth="1.5" />
              <line x1="-2" y1="3" x2="-14" y2="21" stroke="#6b1d2a" strokeWidth="1" />
              <text
                x="-16"
                y="26"
                textAnchor="end"
                fontFamily="Inter, sans-serif"
                fontSize="9"
                fontWeight="600"
                letterSpacing="0.09em"
                fill="#152238"
                stroke="#ede6d7"
                strokeWidth="3.5"
                paintOrder="stroke"
              >
                GENEVA
              </text>
            </g>
          )}
        </svg>

        <div className="powers-map-caption">
          <div className="powers-legend">
            <span className="legend-swatch">
              <i style={{ backgroundColor: '#6b1d2a' }} />
              Selected
            </span>
            <span className="legend-swatch">
              <i style={{ backgroundColor: '#273b59' }} />
              Highlighted Power
            </span>
            <span className="legend-swatch">
              <i style={{ backgroundColor: '#e3dac7' }} />
              Other States
            </span>
          </div>
          <span>Boundary data: Natural Earth 1:110m (Public Domain)</span>
        </div>
      </div>

      <div className="powers-panel">
        <div className="powers-tabs" role="tablist" aria-label="Select a country">
          {config.powers.map((power) => {
            const active = power.id === selectedId;
            return (
              <button
                key={power.id}
                type="button"
                role="tab"
                id={`power-tab-${power.code.toLowerCase()}`}
                aria-selected={active}
                className={`powers-tab ${active ? 'powers-tab--active' : ''}`}
                onClick={() => setSelectedId(power.id)}
              >
                {power.name}
              </button>
            );
          })}
        </div>

        <div className="powers-detail" role="tabpanel">
          <span className="powers-detail__region">
            {selected.region} &middot; {selected.capital}
          </span>
          <h3 className="powers-detail__name">{selected.name}</h3>
          <p className="powers-detail__role">{selected.role}</p>
          <p className="powers-detail__note">{selected.note}</p>

          <div className="powers-detail__meta">
            <div className="committee-card__tags">
              {selected.committees.map((c) => (
                <span key={c} className="tag">
                  {c}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="btn btn--sm"
              style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}
              onClick={() =>
                onNavigate(
                  `/prep-hub?tab=matrix&search=${encodeURIComponent(selected.name === 'United States' ? 'United States' : selected.name)}`
                )
              }
            >
              Check matrix availability
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
