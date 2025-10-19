import { motion } from "framer-motion";

export default function Home() {
  return (
    <section className="hero">
      <motion.div
        className="max-w-lg"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>Impulsa tu negocio con Vision 360</h1>
        <p>
          Estrategias digitales basadas en datos, creatividad y tecnología para
          maximizar tu ROI.
        </p>
        <button>Descubre cómo</button>
      </motion.div>

      <motion.img
        src="https://cdn3d.iconscout.com/3d/premium/thumb/business-growth-illustration-5698339-4744069.png"
        alt="Marketing"
        className="w-80 md:w-[28rem]"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2 }}
      />
    </section>
  );
}
