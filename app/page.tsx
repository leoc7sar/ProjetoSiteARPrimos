export default function Home() {
  return (

    <main className="bg-black text-white">

      {/* HEADER */}

      <header className="bg-red-700 fixed w-full z-50">

        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

          <div className="flex items-center gap-3">

            <img
              src="/logo.png"
              className="w-12 h-12"
            />

            <h1 className="text-xl font-bold text-yellow-400">

              A.R. PRIMOS

            </h1>

          </div>

          <nav className="space-x-6 hidden md:block">

            <a href="#home">Início</a>
            <a href="#produtos">Produtos</a>
            <a href="#ofertas">Ofertas</a>
            <a href="#sobre">Sobre</a>
            <a href="#horarios">Horários</a>
            <a href="#contato">Contato</a>

          </nav>

        </div>

      </header>


      {/* HERO */}

      <section
        id="home"
        className="bg-[url('/banner.jpg')] bg-cover bg-center h-[550px] flex items-center justify-center pt-20"
      >

        <div className="text-center bg-black/70 p-8 rounded">

          <h2 className="text-5xl font-bold text-yellow-400">

            Carnes frescas
            <br />
            todos os dias

          </h2>

          <p className="mt-4">

            Qualidade e tradição desde 2005

          </p>

          <a
            href="https://wa.me/5511945234127"
            target="_blank"
          >

            <button className="mt-6 bg-green-500 px-6 py-3 rounded text-black font-bold">

              Fazer pedido no WhatsApp

            </button>

          </a>

        </div>

      </section>


      {/* PRODUTOS */}

      <section
        id="produtos"
        className="py-16 bg-gray-900"
      >

        <h2 className="text-center text-3xl text-yellow-400 font-bold">

          Nossos Produtos

        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">


          {/* PRODUTO */}

          <div className="bg-black p-6 text-center rounded">

            <img src="/picanha.jpg" />

            <h3 className="mt-4 text-xl font-bold">

              Picanha

            </h3>

            <p className="text-gray-400">

              Cortes selecionados

            </p>

            <a
              href="https://wa.me/5511945234127?text=Olá,%20quero%20Picanha"
              target="_blank"
            >

              <button className="mt-4 bg-green-500 px-4 py-2 rounded text-black">

                Pedir no WhatsApp

              </button>

            </a>

          </div>



          <div className="bg-black p-6 text-center rounded">

            <img src="/costela.jpg" />

            <h3 className="mt-4 text-xl font-bold">

              Costela

            </h3>

            <p className="text-gray-400">

              Ideal para churrasco

            </p>

            <a
              href="https://wa.me/5511945234127?text=Olá,%20quero%20Costela"
              target="_blank"
            >

              <button className="mt-4 bg-green-500 px-4 py-2 rounded text-black">

                Pedir no WhatsApp

              </button>

            </a>

          </div>



          <div className="bg-black p-6 text-center rounded">

            <img src="/carne-moida.jpg" />

            <h3 className="mt-4 text-xl font-bold">

              Carne Moída

            </h3>

            <p className="text-gray-400">

              Fresca todos os dias

            </p>

            <a
              href="https://wa.me/5511945234127?text=Olá,%20quero%20Carne%20Moída"
              target="_blank"
            >

              <button className="mt-4 bg-green-500 px-4 py-2 rounded text-black">

                Pedir no WhatsApp

              </button>

            </a>

          </div>

        </div>

      </section>



      {/* OFERTAS */}

      <section
        id="ofertas"
        className="py-16 bg-red-800 text-center"
      >

        <h2 className="text-3xl font-bold text-yellow-300">

          Ofertas da Semana

        </h2>

        <p className="mt-4">

          Confira nossas promoções especiais!

        </p>

      </section>



      {/* SOBRE */}

      <section
        id="sobre"
        className="py-16 bg-black text-center"
      >

        <h2 className="text-3xl text-yellow-400 font-bold">

          Sobre Nós

        </h2>

        <p className="max-w-3xl mx-auto mt-6 text-gray-300">

          A.R. Primos Comércio de Alimentos LTDA atua desde 2005
          oferecendo carnes frescas, cortes especiais e produtos
          de qualidade para toda a família.

        </p>

      </section>



      {/* HORÁRIOS */}

      <section
        id="horarios"
        className="py-16 bg-gray-900 text-center"
      >

        <h2 className="text-3xl text-yellow-400 font-bold">

          Horário de Funcionamento

        </h2>

        <div className="mt-6 space-y-2">

          <p>Segunda a Sábado: 08:00 – 20:00</p>
          <p>Domingo: 08:00 – 14:00</p>

        </div>

      </section>



      {/* CONTATO */}

      <section
        id="contato"
        className="py-16 bg-black text-center"
      >

        <h2 className="text-3xl text-yellow-400 font-bold">

          Contato

        </h2>

        <p className="mt-4">

          📍 Rua São Gonçalo do Abaeté, 88  
          Parque Tietê - São Paulo - SP

        </p>

        <p className="mt-2">

          📞 (11) 94523-4127

        </p>


        {/* MAPA */}

        <div className="mt-8 max-w-4xl mx-auto">

          <iframe
            src="https://www.google.com/maps?q=Rua São Gonçalo do Abaeté 88 São Paulo&output=embed"
            width="100%"
            height="300"
            loading="lazy"
          />

        </div>

      </section>



      {/* BOTÃO WHATSAPP FLUTUANTE */}

      <a
        href="https://wa.me/5511945234127"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg"
      >

        💬

      </a>



      {/* FOOTER */}

      <footer className="bg-red-700 text-center p-6">

        A.R. Primos Comércio de Alimentos LTDA  
        CNPJ: 07.692.600/0001-07  

      </footer>

    </main>

  )
}