import Header from "../../components/Header/Header";
import Banner from "../../components/Banner/Banner.jsx";
import Cards from "../../components/Cards/Cards.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import Titulo from "../../components/Titulo/Titulo.jsx";
import Botao from "../../components/Botao/Botao.jsx";
import Footer from "../../components/Footer/Footer.jsx";


export default function Home() {
    return (
        <>
            <Header titulo="BOOKPLUS" />
            <Banner />
            <Titulo
                subtitulo="NOVIDADES"
                titulo="Destaques da Semana"
            />
            <div className="container mt-5">
                <div className="row g-4">
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="Aprendendo juntos"
                            descricao="Helena Vasconcelos"
                            imagem="/img1.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="Assim que acaba"
                            descricao="Marcos Dutra"
                            imagem="/img2.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="O poder do Hábito"
                            descricao="Beatriz Muniz"
                            imagem="/img3.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="Diário de um Banana"
                            descricao="Ricardo Almeida"
                            imagem="/img4.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="A empregada"
                            descricao="Fernanda Costa"
                            imagem="/img5.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="As mil partes do meu coração"
                            descricao="Juliano Mendes"
                            imagem="/img6.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="Melhor do que nos filmes"
                            descricao="Dra. Sônia Luz"
                            imagem="/img7.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="Amor Por Engano"
                            descricao="Carlos Eduardo"
                            imagem="/img8.png"
                        />
                    </div>


                </div>
            </div>
            <Footer />

        </>
    );
}