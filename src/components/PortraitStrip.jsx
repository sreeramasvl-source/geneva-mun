import React from 'react';
import config from '../config/conferenceConfig.json';

export default function PortraitStrip() {
  return (
    <div className="portrait-strip">
      {config.portraits.map((person) => (
        <figure key={person.id} className="portrait-card">
          <div className="portrait-card__frame">
            <img
              src={person.image}
              alt={`${person.name}, ${person.role}`}
              className="portrait-card__img"
            />
          </div>
          <figcaption className="portrait-card__caption">
            <span className="portrait-card__name">{person.name}</span>
            <span className="portrait-card__role">
              {person.country} &mdash; {person.role}
            </span>
            <span className="portrait-card__credit">
              Photo: {person.credit} ({person.year}). License: {person.license}.{' '}
              <a href={person.sourceUrl} target="_blank" rel="noreferrer">
                {person.sourceLabel}
              </a>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
