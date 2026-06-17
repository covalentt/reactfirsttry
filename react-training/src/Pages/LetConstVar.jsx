 

const LetConstVar = () => {
  return (
    <div>
      <h1 className='text-5xl md:text-3xl font-bold text-center underline text-blue-400 bg-slate-300 py-5 hover:text-5xl'>Let, Const, Var</h1>
      <div className="lg:grid lg:grid-cols-3 gap-5">
        <div>
            <h2>LET</h2>
            <ul>
                <li>Block scope</li>
                <li>Can be updated but not re-declared</li>
            </ul>
        </div>
        <div>
            <h2>CONST</h2>
            <ul>
                <li>Block scope</li>
                <li>Cannot be updated or re-declared</li>
            </ul>
        </div>
        <div>
            <h2>VAR</h2>
            <ul>
                <li>Function scope</li>
                <li>Can be updated and re-declared</li>
            </ul>
        </div>
      </div>
    </div>
  )
}

export default LetConstVar