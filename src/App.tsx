import {
  BookOpen,
  Heart,
  Clock,
  Sparkles,
  Shield,
  Gift,
  CheckCircle2,
  Star,
  ArrowRight,
  X,
  Check
} from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-[#F8F6F1]">

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.pexels.com/photos/1672301/pexels-photo-1672301.jpeg?auto=compress&cs=tinysrgb&w=1920)"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-[#F8F6F1]" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div className="text-white">

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Talvez Deus esteja te chamando para algo maior…
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
                Em meio à correria da vida, muitos cristãos sentem que sua fé
                está esfriando. Mas bastam alguns minutos por dia para reacender
                sua caminhada com Deus.
              </p>

              <a
  href="https://ggcheckout.com.br/checkout/v2/ayxFhqPyWGWuYEOE8bSz"
  target="_blank"
  className="inline-block bg-[#C8A96A] hover:bg-[#B8964F] text-white px-10 py-5 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl"
>
  Começar meu devocional com Deus
</a>

              <div className="mt-6 flex items-center gap-2 text-sm text-black-300">
                <Star className="w-4 h-4 fill-[#C8A96A] text-[#C8A96A]" />
                <span>
                  Milhares de pessoas buscando fortalecer sua fé todos os dias
                </span>
              </div>

            </div>

            <div className="hidden lg:flex justify-center items-center relative">

  {/* Luz divina */}
  <div className="absolute w-[500px] h-[500px] bg-[#C8A96A] opacity-20 blur-[140px] rounded-full"></div>

  <div className="absolute w-[300px] h-[300px] bg-yellow-300 opacity-30 blur-[100px] rounded-full animate-pulse"></div>

  {/* Mockup */}
  <img
    src="https://i.imgur.com/OU9ptsg.png"
    alt="Devocional"
    className="relative w-[380px] lg:w-[420px] drop-shadow-[0_35px_60px_rgba(200,169,106,0.4)]"
  />

</div>

          </div>
        </div>
      </section>

      {/* PRODUTO */}
      <section className="py-24 bg-[#F8F6F1]">

        <div className="container mx-auto px-4">

          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">

            <div className="relative flex justify-center items-center">

  {/* Luz divina */}
  <div className="absolute w-[420px] h-[420px] bg-[#C8A96A] opacity-20 blur-[120px] rounded-full"></div>

  <div className="absolute w-[260px] h-[260px] bg-yellow-300 opacity-30 blur-[90px] rounded-full animate-pulse"></div>

  {/* Mockup flutuando */}
  <img
    src="https://i.imgur.com/OU9ptsg.png"
    alt="Desafio 21 Dias com Deus"
    className="relative w-full max-w-[420px] h-auto drop-shadow-[0_40px_70px_rgba(200,169,106,0.35)] animate-[float_6s_ease-in-out_infinite]"
  />

  <style>
    {`
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-19px); }
        100% { transform: translateY(0px); }
      }
    `}
  </style>

</div>

            <div>

              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#2F3A56]">
                O Desafio 21 Dias com Deus
              </h2>

              <p className="text-xl mb-8 text-gray-700 leading-relaxed">
                Um devocional cuidadosamente criado para guiar você em uma
                jornada espiritual durante 21 dias.
              </p>

              <div className="space-y-3">
                {[
                  "Um versículo bíblico poderoso",
                  "Uma reflexão profunda",
                  "Uma aplicação prática",
                  "Uma oração guiada"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#C8A96A]" />
                    <span className="text-lg text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className="py-24 bg-white">

        <div className="container mx-auto px-4 max-w-5xl text-center">

          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-[#2F3A56]">
            Para quem é este devocional
          </h2>

          <div className="grid md:grid-cols-2 gap-6 text-left">

            {[
              "Sente que sua fé esfriou nos últimos meses",
              "Quer voltar a ter um momento diário com Deus",
              "Tem uma rotina corrida mas deseja fortalecer sua fé",
              "Busca paz espiritual em meio às dificuldades",
              "Quer desenvolver o hábito do devocional",
              "Deseja se aproximar mais de Deus todos os dias"
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 text-lg text-gray-700"
              >
                <CheckCircle2 className="w-6 h-6 text-[#C8A96A]" />
                <span>{item}</span>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* TRANSFORMAÇÃO */}
      <section className="py-24 bg-[#F8F6F1]">

        <div className="container mx-auto px-4 max-w-6xl">

          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#2F3A56]">
            O que pode mudar em sua vida espiritual
          </h2>

          <div className="relative grid md:grid-cols-2 gap-8 md:gap-16 items-center">

            {/* ANTES */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-50 p-10 rounded-3xl shadow-lg relative">

              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-gray-400 text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide">
                  Antes
                </div>
              </div>

              <ul className="space-y-5 mt-8 text-gray-700 text-lg">
                {[
                  "Falta de tempo para Deus",
                  "Fé enfraquecida",
                  "Correria que afasta da espiritualidade",
                  "Sensação de vazio espiritual"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <X className="w-6 h-6 text-gray-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

            </div>

            {/* SETA */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
              <div className="bg-[#C8A96A] rounded-full p-4 shadow-2xl">
                <ArrowRight className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Card DEPOIS */}
<div className="bg-white p-10 rounded-3xl shadow-2xl border-[3px] border-[#C8A96A] relative overflow-hidden">

{/* Glow dourado */}
<div className="absolute inset-0 bg-gradient-radial from-[#C8A96A]/10 via-transparent to-transparent opacity-50"></div>

{/* Badge */}
<div className="flex justify-center mb-6 relative z-10">
  <div className="bg-gradient-to-r from-[#C8A96A] to-[#B8964F] text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg">
    Depois de 21 dias
  </div>
</div>

<ul className="space-y-5 text-gray-700 text-lg relative z-10">
{[
'Rotina diária com Deus',
'Mais paz espiritual',
'Fé fortalecida',
'Clareza e direção para sua vida'
].map((item, index) => (
<li key={index} className="flex items-start gap-3">
<Check className="w-6 h-6 text-[#C8A96A] flex-shrink-0 mt-0.5" />
<span className="font-medium">{item}</span>
</li>
))}
</ul>

</div>
          </div>

          {/* Versículo */}
          <div className="mt-12 text-center">
            <p className="text-lg italic text-gray-600 font-serif">
              "Chegai-vos a Deus, e Ele se chegará a vós."
            </p>
            <p className="text-sm text-gray-500 mt-1">Tiago 4:8</p>
          </div>

        </div>
      </section>

      {/* BÔNUS */}
      <section className="py-24 bg-[#2F3A56] text-white">

        <div className="container mx-auto px-4">

          <div className="text-center mb-16">
            <Gift className="w-16 h-16 mx-auto mb-4 text-[#C8A96A]" />
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Você também receberá estes bônus
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

            {[
              {
                title: "7 Orações para Momentos Difíceis",
                value: "R$17",
                desc: "Orações poderosas para enfrentar desafios",
                image: "https://i.imgur.com/9bkYhbm.jpeg"
              },
              {
                title: "Guia para Criar o Hábito de Devocional",
                value: "R$27",
                desc: "Estratégias práticas para manter consistência",
                image: "https://i.imgur.com/w5NYKOL.jpeg"
              },
              {
                title: "Plano de Leitura Bíblica de 30 Dias",
                value: "R$17",
                desc: "Continue sua jornada após os 21 dias",
                image: "https://i.imgur.com/VvXWGRH.jpeg"
              }
            ].map((bonus, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border-2 border-[#C8A96A]/30 hover:border-[#C8A96A] transition-all duration-500 transform hover:scale-105"
              >

                <div className="mb-6 flex justify-center">
                  <img
                    src={bonus.image}
                    alt={bonus.title}
                    className="w-28 h-auto rounded-lg"
                  />
                </div>

                <div className="text-[#C8A96A] text-3xl font-bold mb-4 line-through">
                  {bonus.value}
                </div>

                <h3 className="text-2xl font-bold mb-3">{bonus.title}</h3>

                <p className="text-gray-300">{bonus.desc}</p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
<section className="py-24 bg-[#F8F6F1]">
  <div className="container mx-auto px-4 max-w-6xl">

    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-[#2F3A56] mb-4">
        Testemunhos de quem já começou essa jornada
      </h2>
      <p className="text-xl text-gray-600">
        Pessoas que decidiram separar alguns minutos por dia para Deus
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">

      {[
        {
          name: "Ana Paula",
          text: "Eu estava me sentindo distante de Deus e sem direção. Esses devocionais me ajudaram a voltar a ter um momento diário com Ele. Hoje começo meu dia muito mais em paz.",
        },
        {
          name: "Carlos Henrique",
          text: "Minha rotina sempre foi muito corrida e eu nunca conseguia manter constância com devocionais. Esse desafio de 21 dias me ajudou a criar esse hábito.",
        },
        {
          name: "Mariana Souza",
          text: "Cada reflexão parece que foi escrita exatamente para o momento que estou vivendo. Tem sido uma experiência muito especial com Deus.",
        }
      ].map((dep, index) => (
        <div
          key={index}
          className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
        >

          <div className="flex mb-4 text-[#C8A96A]">
            ⭐⭐⭐⭐⭐
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            "{dep.text}"
          </p>

          <div className="font-semibold text-[#2F3A56]">
            {dep.name}
          </div>

        </div>
      ))}

    </div>

  </div>
</section>

      {/* GARANTIA */}
      <section className="py-24 bg-white">

        <div className="container mx-auto px-4 max-w-3xl text-center">

          <Shield className="w-16 h-16 mx-auto mb-6 text-[#C8A96A]" />

          <h2 className="text-4xl font-bold mb-6 text-[#2F3A56]">
            Garantia incondicional de 7 dias
          </h2>

          <p className="text-xl text-gray-700 leading-relaxed">
            Se por qualquer motivo você sentir que este devocional não ajudou
            em sua caminhada com Deus, basta solicitar o reembolso.
          </p>

          <p className="text-xl text-gray-700 mt-4">
            Você recebe <strong>100% do seu dinheiro de volta</strong>.
            Sem perguntas. Sem burocracia.
          </p>

        </div>
      </section>

      {/* VALOR */}
      <section className="py-24 bg-white">

        <div className="container mx-auto px-4 max-w-4xl">

          <div className="bg-gradient-to-br from-[#F8F6F1] to-white rounded-3xl shadow-2xl p-12 border-2 border-[#C8A96A]/20">

            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-[#2F3A56]">
              Valor total do investimento
            </h2>

            <div className="space-y-4 mb-8">
              {[
                { item: "Devocional 21 dias", value: "R$27" },
                { item: "7 Orações especiais", value: "R$17" },
                { item: "Guia devocional", value: "R$27" },
                { item: "Plano leitura bíblica", value: "R$17" }
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center text-lg border-b border-gray-200 pb-3"
                >
                  <span className="text-gray-700">{item.item}</span>
                  <span className="font-semibold text-[#2F3A56] line-through">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center text-2xl font-bold border-t-2 border-[#C8A96A] pt-6 mb-12">
              <span className="text-[#2F3A56]">Valor total:</span>
              <span className="text-[#ff3131] line-through">R$88</span>
            </div>

            <div className="text-center">

              <p className="text-2xl md:text-3xl font-bold mb-4 text-[#2F3A56]">
                Hoje você pode começar sua jornada por apenas
              </p>

              <div className="mb-8">
                <div className="text-7xl md:text-8xl font-bold text-[#C8A96A] mb-2">
                  R$9,90
                </div>
                <p className="text-gray-600">
                  Acesso imediato após a compra
                </p>
              </div>

              <a
  href="https://ggcheckout.com.br/checkout/v2/ayxFhqPyWGWuYEOE8bSz"
  target="_blank"
  className="inline-block bg-[#C8A96A] hover:bg-[#B8964F] text-white px-12 py-6 rounded-full text-2xl font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl w-full md:w-auto"
>
  Quero começar meu devocional com Deus
</a>

            </div>

          </div>
        </div>
      </section>

      {/* CTA FINAL */}
<section className="py-24 bg-[#2F3A56] text-white">
  <div className="container mx-auto px-4 max-w-4xl text-center">

    <h2 className="text-4xl md:text-5xl font-bold mb-6">
      Sua transformação espiritual está a 
      <span className="text-[#C8A96A]"> 1 passo </span>
      de começar
    </h2>

    <p className="text-xl text-gray-300 mb-10 leading-relaxed">
      Não deixe mais dias passarem sem separar um tempo com Deus.
      Os próximos 21 dias podem marcar o início de uma nova fase
      na sua caminhada espiritual.
    </p>

    {/* Caixa promessa */}
    <div className="bg-[#1E2740] border border-[#C8A96A] rounded-2xl p-8 mb-10 shadow-lg">

      <h3 className="text-2xl font-bold text-[#C8A96A] mb-3">
        ✨ Lembre-se da promessa:
      </h3>

      <p className="text-lg mb-2">
        Se em 7 dias você não sentir sua fé mais fortalecida,
        devolvemos seu dinheiro.
      </p>

      <p className="text-gray-400">
        Você não tem nada a perder. Apenas uma nova jornada com Deus para ganhar.
      </p>

    </div>

    {/* BOTÃO */}
    <a
  href="https://ggcheckout.com.br/checkout/v2/ayxFhqPyWGWuYEOE8bSz"
  target="_blank"
  className="inline-block bg-[#C8A96A] hover:bg-[#B8964F] text-white px-14 py-6 rounded-full text-2xl font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl"
>
  ✨ Quero começar meus 21 dias com Deus
</a>

    {/* rodapé */}
    <div className="mt-12 text-gray-400 text-sm">
      <p>© {new Date().getFullYear()} Desafio 21 Dias com Deus</p>
      <p className="mt-1">
        Desenvolvido para ajudar cristãos a fortalecer sua fé diariamente
      </p>
    </div>

  </div>
</section>

      {/* BOTÃO WHATSAPP FLUTUANTE */}
<a
  href="https://wa.me/5535998169180?text=Olá%20quero%20saber%20mais%20sobre%20o%20Devocional%2021%20Dias%20com%20Deus"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 z-50"
>
  <div className="bg-[#25D366] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300">

    <img
      src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
      alt="WhatsApp"
      className="w-8 h-8"
    />

  </div>
</a>

    </div>
  );
}

export default App;