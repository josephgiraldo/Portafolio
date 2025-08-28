import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      
  <header>
    <h1>Joseph David Giraldo Galvez</h1>
    <p>Desarrollador Web | Estudiante | Creativo</p>
  </header>

  <nav>
    <a href="#introduccion">Introducción</a>
    <a href="#sobre-mi">Sobre mí</a>
    <a href="#educacion">Educación</a>
    <a href="#experiencia">Experiencia</a>
    <a href="#hobbies">Hobbies</a>
    <a href="#habilidades">Habilidades</a>
    <a href="#proyectos">Proyectos</a>
    <a href="#contacto">Contacto</a>
  </nav>

  <section id="introduccion">
    <h2>Introducción</h2>
    <div class="card">
      <p>Bienvenido a mi portafolio personal. Aquí podrás conocer más sobre mi perfil, 
      mi experiencia en el desarrollo web, mis intereses y proyectos destacados. 
      Me apasiona aprender nuevas tecnologías y seguir creciendo como desarrollador.</p>
    </div>
  </section>

  <section id="sobre-mi">
    <h2>Sobre mí</h2>
    <div class="card">
      <p>¡Hola! Soy Joseph, una persona apasionada por el desarrollo web, la tecnología 
      y el aprendizaje constante. Me encanta crear cosas nuevas y mejorar mis habilidades cada día.</p>
    </div>
  </section>

  <section id="educacion">
    <h2>Educación</h2>
    <div class="card">
      <ul>
        <li><strong>Bachillerato Tecnico</strong> - Colegio Felix de Bedout Moreno (2025)</li>
        <li><strong>Estudiante de Desarrollo de Software</strong> </li>
        <li><strong>Cursos Adicionales</strong> - JavaScript, HTML, CSS, C#</li>
      </ul>
    </div>
  </section>

  <section id="experiencia">
    <h2>Experiencia</h2>
    <div class="card">
      <ul>
        <li><strong>Proyecto Personal:</strong> Creación de un blog de tecnología</li>
        <li><strong>Proyecto Académico:</strong> Pagina de administracion de implementos deportivos</li>
        <li><strong>Prácticas:</strong> Diseño de páginas web sencillas</li>
      </ul>
    </div>
  </section>

  <section id="hobbies">
    <h2>Mis Hobbies</h2>
    <div class="card">
      <ul>
        <li>Leer libros de ciencia ficción</li>
        <li>Programar y aprender nuevas tecnologías</li>
        <li>Jugar videojuegos</li>
        <li>Hacer ejercicio al aire libre</li>
        <li>Escuchar música</li>
      </ul>
    </div>
  </section>

  <section id="habilidades">
    <h2>Habilidades</h2>
    <div class="card">
      <ul>
        <li>HTML, CSS, JavaScript y C#</li>
        <li>Mente abierta</li>
        <li>Rapido aprendizaje</li>
        <li>Trabajo en equipo</li>
        <li>Comunicación efectiva</li>
      </ul>
    </div>
  </section>

  <section id="proyectos">
    <h2>Proyectos</h2>
    <div class="card">
      <p>Estos son algunos de los proyectos de programación que he realizado hasta el momento:</p>
      <ul>
        <li>Mi página web personal</li>
        <li>Pagina de administracion de implementos deportivos de una institucion</li>
        <li>Blog de tecnología</li>
      </ul>
    </div>
  </section>

  <section id="contacto">
    <h2>Contacto</h2>
    <div class="card">
      <p>📧 Email: josephdavidgiraldog@gmail.com</p>
      <p>📱 Teléfono: +57   3195397033</p>
      <p>🌐 Redes Sociales: 
        <a href="https://www.instagram.com/josephgiraldog?igsh=MTkxcGNqY3k4dzk2bg%3D%3D" target="_blank">Instagram</a>
      </p>
    </div>
  </section>

  <footer>
    <p>© 2025 Joseph David Giraldo Galvez - Todos los derechos reservados.</p>
  </footer>

    </div>
  );
}

export default App;
