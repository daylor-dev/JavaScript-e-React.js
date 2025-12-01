class CicloDeVida extends React.Component{ // Componente React classe 
    constructor(props){
        super(props); // função super() está "pegando" as propriedades
        this.state = {contador: 0};
        console.log("Construtor"); //retorna no console a palavra "Construtor"
    }
// A lógica: se botão for clicado 0 vezes, ele está no estado Construtor

componentDidMount(){
console.log("Componente foi montado");}

componentDidUpdate(prevProps,prevState){
    console.log("Componente foi atualizado");
    console.log("Estado anterior:", prevState);
    console.log("Estado atual:", this.state);
}
    componentWillUnmount(){
        console.log("Componente será desmontado");
    }
    incrementar = () => {
        this.setState({contador: this.state.contador + 1})
    };
    render(){
        console.log("Renderização");
        return React.createElement("div", null, React.createElement("h1", null, "Contador: ", this.state.contador),
        React.createElement("button", {onClick: this.incrementar}, "Atualizar")
    );
    }
}
const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(React.createElement(CicloDeVida));