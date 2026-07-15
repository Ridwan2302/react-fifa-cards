import Card from 'react-bootstrap/Card';

function Player({
  name = 'Joueur inconnu',
  team = 'Équipe inconnue',
  nationality = 'Non renseignée',
  jerseyNumber = 0,
  age = 0,
  image = '/images/players/default.svg',
}) {
  return (
    <Card
      className="player-card"
      style={{
        width: '18rem',
        margin: '1rem',
        borderRadius: '18px',
        overflow: 'hidden',
        border: 'none',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
      }}
    >
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={{ backgroundColor: '#0f172a' }}
      />
      <Card.Body style={{ textAlign: 'center', padding: '1.25rem' }}>
        <Card.Title style={{ fontWeight: 700, fontSize: '1.25rem' }}>
          {name}
        </Card.Title>
        <Card.Subtitle
          style={{ color: '#6b7280', marginBottom: '0.9rem' }}
        >
          {team}
        </Card.Subtitle>
        <Card.Text as="div" style={{ fontSize: '0.95rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0.3rem 0',
              borderTop: '1px solid #e5e7eb',
            }}
          >
            <span>Nationalité</span>
            <strong>{nationality}</strong>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0.3rem 0',
              borderTop: '1px solid #e5e7eb',
            }}
          >
            <span>Numéro</span>
            <strong>#{jerseyNumber}</strong>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0.3rem 0',
              borderTop: '1px solid #e5e7eb',
            }}
          >
            <span>Âge</span>
            <strong>{age} ans</strong>
          </div>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: 'Joueur inconnu',
  team: 'Équipe inconnue',
  nationality: 'Non renseignée',
  jerseyNumber: 0,
  age: 0,
  image: '/images/players/default.svg',
};

export default Player;
