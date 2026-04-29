

export default function Formulario () {




const hanlderSumbit = (e) => {
    e.preventDefault();
}


    return(
        <div className="Formulario">
            <h1>Componente Formulario</h1>
            <form onSubmit={hanlderSumbit}>
                <input 
                type="text"
                placeholder="Documento"
                onChange={(e) => setDocumento(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Apellidos"
                    onChange={(e) => setApellidos(e.target.value)}
                />
                <input 
                    type="text"
                    placeholder="Nombre"
                    onChange={(e) => setNombre(e.target.value)}
                    />
                    <select
                    >
                        <option value="Alumnos">Alumnos</option>

                    </select>
            </form>
        </div>
    )
}