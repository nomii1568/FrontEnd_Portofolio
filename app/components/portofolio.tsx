export default function Portofolio() {
  return (
    <section className="portofolio" id="portofolio">
        <div className="portofolio-box">
            <h2 className="heading">Portofolios</h2>
            <div className="wrapper">
                <div className="portofolio-item">
                    <img src="logos/pokemon.png" alt="" />
                    <h2>Pokémon</h2>
                    <p>
                        This is my Pokémon game!
                    </p>
                </div>
                <div className="portofolio-item">
                    <img src="logos/lads.png" alt="" />
                    <h2>Love and Deepspace</h2>
                    <p>
                        This is my Love and Deepspace game!
                    </p>
                </div>
                <div className="portofolio-item">
                    <img src="logos/roblox.png" alt="" />
                    <h2>Roblox</h2>
                    <p>
                        This is my Roblox game!
                    </p>
                </div>
            </div>
        </div>
    </section>
  );
}