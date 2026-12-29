import { focoDaFoto } from '@/lib/focoFotos';
import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { WaveDivider } from './WaveDivider';

// Imagens da escola - estrutura
import fachadaPlayground from '@/assets/escola/fachada-playground.jpg';
import bercarioSensorial from '@/assets/escola/bercario-sensorial.jpg';
import salaAtividades from '@/assets/escola/sala-atividades.jpg';
import refeitorio from '@/assets/escola/refeitorio.jpg';
import salaInfantil from '@/assets/escola/sala-infantil.jpg';
import salaFundamental01 from '@/assets/escola/sala-fundamental-01.jpg';

// Imagens da escola - atividades com crianças (Ed. Infantil / Kids)
import kidsHorta from '@/assets/escola/kids-horta.jpg';
import playgroundCavalinhos from '@/assets/escola/playground-cavalinhos.jpg';
import kidsPonteTrio from '@/assets/escola/kids-ponte-trio.jpg';
import leituraMesa from '@/assets/escola/leitura-mesa.jpg';
import infantilPlaygroundEscorregador from '@/assets/escola/infantil-playground-escorregador.jpg';

interface GalleryImage {
  src?: string;
  alt: string;
  category?: string;
}

// Galeria padrão com mix de estrutura e atividades (Ed. Infantil)
const defaultImages: GalleryImage[] = [
  { src: kidsHorta, alt: 'Crianças cuidando das plantas no jardim', category: 'jardim' },
  { src: salaInfantil, alt: 'Sala de Educação Infantil com mesas grupais', category: 'salas' },
  { src: infantilPlaygroundEscorregador, alt: 'Crianças brincando no playground', category: 'playground' },
  { src: kidsPonteTrio, alt: 'Três amigas na ponte de cordas do playground', category: 'playground' },
  { src: leituraMesa, alt: 'Crianças lendo no espaço de leitura', category: 'leitura' },
  { src: refeitorio, alt: 'Refeitório com cadeiras coloridas', category: 'refeitório' },
];

interface GaleriaPreviewProps {
  title?: string | ReactNode;
  images?: GalleryImage[];
  showWaves?: boolean;
  uniformGrid?: boolean;
}

export function GaleriaPreview({
  title = 'Nossa Estrutura',
  images = defaultImages,
  showWaves = false,
  uniformGrid = false,
}: GaleriaPreviewProps) {
  return (
    <>
      {showWaves && <WaveDivider color="white" />}
      <section className="section-padding bg-card">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="heading-section">{title}</h2>
            <p className="mt-4 text-muted-foreground">
              Espaços projetados para o desenvolvimento integral do seu filho
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`group overflow-hidden rounded-2xl bg-muted ${
                  !uniformGrid && index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <div className={`relative ${!uniformGrid && index === 0 ? 'aspect-square md:aspect-[4/3]' : 'aspect-square'}`}>
                  {image.src ? (
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={focoDaFoto(image.src)}
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                      {image.alt}
                    </div>
                  )}
                  {image.category && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="text-sm font-medium text-white capitalize">
                        {image.category}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
