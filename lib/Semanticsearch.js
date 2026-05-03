// ============================================================================
//  VIORELS MOTORS V2 — lib/semanticSearch.js
//
//  Motor de búsqueda semántica para el Simulador de Presupuesto.
//  Recibe texto libre del usuario y lo mapea a un problema mecánico
//  definido en data.js mediante análisis de palabras clave ponderadas.
//
//  Estrategia:
//    1. Normalizar texto (lowercase, sin tildes, sin puntuación)
//    2. Tokenizar en palabras individuales y bigramas
//    3. Calcular score por problema basado en coincidencia de keywords
//    4. Devolver el mejor match con su servicio asociado
// ============================================================================

import { mechanicalProblems } from "@/data/data";

// ─── NORMALIZACIÓN ───────────────────────────────────────────────────────────

/**
 * normalize — convierte texto a minúsculas sin tildes ni puntuación especial.
 * Preserva espacios para tokenización posterior.
 *
 * @param {string} text
 * @returns {string}
 */
function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")        // quitar tildes
    .replace(/[^a-z0-9\s]/g, " ")           // quitar puntuación
    .replace(/\s+/g, " ")                   // colapsar espacios múltiples
    .trim();
}

// ─── TOKENIZACIÓN ────────────────────────────────────────────────────────────

/**
 * tokenize — genera tokens individuales y bigramas (pares de palabras) desde texto.
 * Los bigramas permiten capturar frases como "check engine" o "no arranca".
 *
 * @param {string} normalizedText
 * @returns {string[]}  array de unigrams + bigrams
 */
function tokenize(normalizedText) {
  const words = normalizedText.split(" ").filter((w) => w.length > 1);
  const bigrams = [];

  for (let i = 0; i < words.length - 1; i++) {
    bigrams.push(`${words[i]} ${words[i + 1]}`);
  }

  return [...words, ...bigrams];
}

// ─── SCORING ─────────────────────────────────────────────────────────────────

/**
 * scoreProblems — puntúa cada problema mecánico contra los tokens del usuario.
 *
 * Sistema de puntaje:
 *   - Keyword exacta (1 palabra)  → +2 puntos por coincidencia
 *   - Bigrama exacto (2 palabras) → +4 puntos (más específico = mayor peso)
 *   - Coincidencia parcial        → +1 punto (substring match)
 *
 * @param {string[]} tokens     — tokens generados del input del usuario
 * @param {string} normalInput  — texto normalizado completo (para substrings)
 * @returns {{ problem: object, score: number }[]} — todos los problemas con su score
 */
function scoreProblems(tokens, normalInput) {
  return mechanicalProblems.map((problem) => {
    let score = 0;

    problem.keywords.forEach((kw) => {
      const normalKw = normalize(kw);
      const kwWords = normalKw.split(" ");

      if (kwWords.length >= 2) {
        // Bigrama o frase multipalabra
        if (tokens.includes(normalKw)) {
          score += 4;                                // coincidencia exacta de frase
        } else if (normalInput.includes(normalKw)) {
          score += 3;                                // coincidencia de substring
        }
      } else {
        // Unigrama (palabra individual)
        if (tokens.includes(normalKw)) {
          score += 2;                                // coincidencia exacta de palabra
        } else if (normalInput.includes(normalKw)) {
          score += 1;                                // coincidencia parcial
        }
      }
    });

    return { problem, score };
  });
}

// ─── API PÚBLICA ─────────────────────────────────────────────────────────────

/**
 * searchMechanicalProblem — función principal del motor semántico.
 *
 * @param {string} userInput  — texto libre ingresado por el usuario
 *
 * @returns {{
 *   found:        boolean,
 *   problem:      object | null,        — el objeto del problema más probable
 *   confidence:   number,               — score normalizado 0-100
 *   allMatches:   { problem, score }[], — todos los resultados ordenados
 *   inputLength:  number,               — largo del input procesado
 * }}
 *
 * @example
 *   const result = searchMechanicalProblem("mi carro vibra mucho al manejar");
 *   // result.problem.relatedServiceId → "suspension"
 *   // result.confidence → 85
 */
export function searchMechanicalProblem(userInput) {
  // Guardia: input vacío o demasiado corto
  if (!userInput || userInput.trim().length < 4) {
    return {
      found:       false,
      problem:     null,
      confidence:  0,
      allMatches:  [],
      inputLength: (userInput || "").length,
    };
  }

  const normalInput = normalize(userInput);
  const tokens      = tokenize(normalInput);

  // Puntuar todos los problemas
  const scored = scoreProblems(tokens, normalInput);

  // Ordenar de mayor a menor score
  const sorted = scored.sort((a, b) => b.score - a.score);

  const best       = sorted[0];
  const maxScore   = best.score;

  // Si el mejor score es 0, no hay coincidencia relevante
  if (maxScore === 0) {
    return {
      found:       false,
      problem:     null,
      confidence:  0,
      allMatches:  sorted,
      inputLength: userInput.length,
    };
  }

  // Normalizar confidence a 0-100 usando el score máximo teórico posible
  // (asumimos que 12 puntos = 100% para problemas con keywords largas)
  const CONFIDENCE_CEILING = 20;
  const rawConfidence = Math.min((maxScore / CONFIDENCE_CEILING) * 100, 100);
  const confidence    = Math.round(rawConfidence);

  let bestProblem = best.problem;
  if (bestProblem.relatedServiceId === "electrico" || bestProblem.relatedServiceId === "ac") {
    bestProblem = {
      ...bestProblem,
      relatedServiceId: null, // Forces fallback to DIAGNÓSTICO GENERAL
      advice: "Este servicio no está disponible actualmente. Te contactamos para orientarte.",
    };
  }

  return {
    found:       true,
    problem:     bestProblem,
    confidence,
    allMatches:  sorted,
    inputLength: userInput.length,
  };
}

/**
 * getTopMatches — devuelve los N mejores matches con score > 0.
 * Útil para mostrar sugerencias alternativas en el simulador.
 *
 * @param {string} userInput
 * @param {number} [n=3]  — cuántos resultados devolver
 * @returns {{ problem: object, score: number }[]}
 */
export function getTopMatches(userInput, n = 3) {
  if (!userInput || userInput.trim().length < 4) return [];

  const normalInput = normalize(userInput);
  const tokens      = tokenize(normalInput);
  const scored      = scoreProblems(tokens, normalInput);

  return scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, n);
}

/**
 * buildSimulatorMessage — construye el mensaje de WhatsApp del simulador.
 * Integra los datos del diagnóstico en un string para encodeURIComponent.
 *
 * @param {{
 *   userInput:    string,
 *   problem:      object | null,
 *   vehicle?:     string,
 *   selectedDate?: string,
 *   selectedTime?: string,
 * }} params
 *
 * @returns {string}  — mensaje plano listo para WhatsApp
 */
export function buildSimulatorMessage({ userInput, problem, vehicle, selectedDate, selectedTime }) {
  const lines = ["¡Hola! Vengo del simulador de Viorels Motors."];
  lines.push("");
  lines.push(`📋 *Mi problema:* ${userInput}`);

  if (problem) {
    lines.push(`🔧 *Diagnóstico probable:* ${problem.symptom}`);
    lines.push(`⚠️ *Urgencia:* ${problem.urgency}`);
  }

  if (vehicle) {
    lines.push(`🚗 *Mi vehículo:* ${vehicle}`);
  }

  if (selectedDate && selectedTime) {
    lines.push(`📅 *Fecha preferida:* ${selectedDate} a las ${selectedTime}`);
  }

  lines.push("");
  lines.push("¿Pueden confirmar disponibilidad?");

  return lines.join("\n");
}