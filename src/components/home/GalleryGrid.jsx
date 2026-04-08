import React from "react";
import { motion } from "framer-motion";

const GALLERY_IMAGES = [
  "https://media.base44.com/images/public/user_68eb0129e5c21c94fb1a127c/3cc27e5bb_WhatsAppImage22026-04-07at214459.jpeg",
  "https://media.base44.com/images/public/user_68eb0129e5c21c94fb1a127c/4755bc801_WhatsAppImage32026-04-07at214459.jpeg",
  "https://media.base44.com/images/public/user_68eb0129e5c21c94fb1a127c/247acbb62_WhatsAppImage42026-04-07at214459.jpeg",
  "https://media.base44.com/images/public/user_68eb0129e5c21c94fb1a127c/2bc26abef_WhatsAppImage52026-04-07at214459.jpeg",
  "https://media.base44.com/images/public/user_68eb0129e5c21c94fb1a127c/479a29fea_WhatsAppImage62026-04-07at214500.jpeg",
  "https://media.base44.com/images/public/user_68eb0129e5c21c94fb1a127c/8918ebf83_WhatsAppImage72026-04-07at214500.jpeg",
  "https://media.base44.com/images/public/user_68eb0129e5c21c94fb1a127c/3cdfe9108_WhatsAppImage82026-04-07at214500.jpeg",
];

export default function GalleryGrid() {
  return (
    <section className="px-6 py-16">
      <div className="text-center mb-12">
        <span className="text-sm font-body tracking-widest uppercase text-accent font-medium">Portfólio</span>
        <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-2">
          Nossos <span className="font-script text-primary">Trabalhos</span>
        </h2>
        <p className="text-muted-foreground mt-3 max-w-md mx-auto font-light">
          Cada cliente é única, e cada transformação é uma obra de arte
        </p>
      </div>

      <div className="columns-2 md:columns-3 gap-3 space-y-3">
        {GALLERY_IMAGES.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="break-inside-avoid"
          >
            <div className="relative group overflow-hidden rounded-2xl">
              <img
                src={img}
                alt={`Trabalho ${i + 1}`}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
