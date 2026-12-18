import { Link } from "@/lib/router";

const FAQS = [
  {
    q: "¿Dónde están ubicados y hacen envíos?",
    a: "Trabajamos desde Wilde, Avellaneda (no tenemos local a la calle). Hacemos envíos a CABA y GBA Sur; el costo y la coordinación se acuerdan por WhatsApp según tu zona.",
  },
  {
    q: "¿Cómo pido una torta personalizada?",
    a: "Completá el formulario de presupuesto con la temática, los rellenos, las porciones y la fecha, y te respondemos por WhatsApp con el precio y los detalles.",
  },
  {
    q: "¿Puedo elegir sabores, rellenos y diseño?",
    a: "Sí. Cada pedido se arma a tu gusto: contanos la ocasión y qué te imaginás, y te proponemos opciones.",
  },
  {
    q: "¿Qué productos hacen?",
    a: "Tortas, tartas dulces y saladas, desayunos y muffins, además de postres para mesas dulces y eventos.",
  },
];

const FaqSection = () => (
  <section id="preguntas-frecuentes" className="py-20 bg-background" aria-labelledby="faq-titulo">
    <div className="container mx-auto px-4 max-w-3xl">
      <div className="text-center mb-10">
        <h2 id="faq-titulo" className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
          Preguntas frecuentes
        </h2>
        <p className="text-muted-foreground">Lo que más nos consultan sobre pedidos y envíos.</p>
      </div>

      <div className="space-y-3">
        {FAQS.map((item) => (
          <details key={item.q} className="group bg-card border border-border rounded-2xl px-5 py-4">
            <summary className="cursor-pointer list-none font-semibold text-foreground flex items-center justify-between gap-4">
              {item.q}
              <span aria-hidden="true" className="text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
            </summary>
            <p className="mt-3 text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>

      <p className="text-center mt-8 text-sm text-muted-foreground">
        ¿Otra consulta?{" "}
        <Link to="/presupuesto" className="text-primary underline underline-offset-4">
          Pedí tu presupuesto
        </Link>
      </p>
    </div>
  </section>
);

export default FaqSection;
