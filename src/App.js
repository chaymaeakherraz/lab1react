import HelloWorld from './HelloWorld';
import Greeting from './Greeting';
import Profil from './Profil';
import Voiture from './Voiture';
import ListeCourses from './ListeCourses';
import './App.css';

function App() {
  const utilisateur = {
    nom: 'Emma',
    photo: '/user.png'
  };

  return (
    <div className="container">
      <h1>Mon App React</h1>

      <HelloWorld />
      <Greeting prenom="Alice" />
      <Profil utilisateur={utilisateur} taille={150} />

      <div className="voiture">
        <Voiture marque="Toyota" modele="Corolla" couleur="Rouge" />
      </div>
      <div className="voiture">
        <Voiture marque="BMW" modele="X5" couleur="Noir" />
      </div>
      <div className="voiture">
        <Voiture marque="Audi" modele="A4" couleur="Blanc" />
      </div>

      <h2>Courses :</h2>
      <ListeCourses elements={['Pain', 'Lait', 'Oeufs']} />
      <ListeCourses elements={['Pomme', 'Banane', 'Orange']} />
    </div>
  );
}

export default App;