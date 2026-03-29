/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Layout } from './components/layout/Layout';
import { GlassContainer } from './components/ui/GlassContainer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <Layout>
      <GlassContainer className="flex flex-col items-center justify-center text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
        >
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white/90">
            Computer Graphics
          </h1>
          <p className="mt-4 font-sans text-lg md:text-xl text-white/50 font-light tracking-wide">
            An exploration of light, form, and motion.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 2, ease: "easeInOut" }}
          className="w-12 h-[1px] bg-white/20 my-8"
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 2.5, ease: "easeOut" }}
        >
          <p className="font-sans text-sm text-white/40 uppercase tracking-[0.2em]">
            Phase 1: The Atmospheric Foundation
          </p>
        </motion.div>
      </GlassContainer>
    </Layout>
  );
}
