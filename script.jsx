const { useState } = React;

function ProductosCard(props) {
    const [cantidad, setCantidad] = useState(0);

    const aumentarCantidad = () => {
        setCantidad(cantidad + 1);
    }

    const disminuirCantidad = () => {
        if (cantidad > 0) {
            setCantidad(cantidad - 1);
        }
    }

    const resetearCantidad = () => {
        setCantidad(0);
    }

    return (
        <div className="Contenido-Card">
            <div className="imagen-card">
                <img src={props.imagen} alt={props.alt} />
            </div>
            <div className="sub-title">
                <h2>{props.subtitle}</h2>
            </div>
            <div className="resumen">
                <p>{props.resumen}</p>
            </div>
            <div className="Contador">
                <button onClick={disminuirCantidad}>-</button>
                <span>{cantidad}</span>
                <button onClick={aumentarCantidad}>+</button>
                <button onClick={resetearCantidad}>Reiniciar</button>
            </div>
        </div>
    )
}

const Contenido = [
    {
        id: 1,
        img: 'https://s3-us-west-2.amazonaws.com/my-car-mexico/modelos/9d2f2822/Lobo-Raptor-R-2024-01_11zon.webp',
        subtitle: 'FORD LOBO RAPTOR 2025',
        resumen: 'La Ford Raptor 2025 es una familia de camionetas todoterreno de alto rendimiento (Lobo/F-150, Ranger, Bronco) con enfoque extremo en off-road...'
    },
    {
        id: 2,
        img: 'https://acnews.blob.core.windows.net/imgnews/large/NAZ_7a67b60c421c489dbe88eabc449f211f.webp',
        subtitle: 'RAM 1500 RHO 2025',
        resumen: 'Impulsada por un nuevo motor turbo, la Nueva RAM 1500 RHO 2025 redefine los límites de las pickups todoterreno...'
    },
    {
        id: 3,
        img: 'https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/pickups-and-trucks/2025-cheyenne/mov/01-images/exterior/cheyenne-exterior-01.jpg?imwidth=960',
        subtitle: 'CHEVROLET CHEYENNE ZR2 BISON 2025',
        resumen: 'Lleva tu lado más Off-Road a otro nivel con la versión ZR2 Bison, que cuenta con un diseño exclusivo AEV®...'
    }
]

function App() {
    return (
        <div className="app-card">
            {Contenido.map((producto) => 
                <ProductosCard 
                    key={producto.id}
                    imagen={producto.img}
                    alt={producto.alt}
                    subtitle={producto.subtitle}
                    resumen={producto.resumen}
                />
            )}
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);