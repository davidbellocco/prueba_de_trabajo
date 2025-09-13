function calcularGanancia(monto, tipo) {
  let porcentaje;

  if (monto >= 500000 && monto < 7000000) {
    if (tipo === "nuevo") {
      porcentaje = 0.10;
    } else if (tipo === "renovado") {
      porcentaje = 0.055;
    } else {
      return { error: "Tipo no válido para este rango. Usa 'nuevo' o 'renovado'" };
    }
  } else if (monto >= 7000000 && monto < 15000000) {
    if (tipo === "nuevo") {
      porcentaje = 0.05;
    } else if (tipo === "renovado") {
      porcentaje = 0.025;
    } else {
      return { error: "Tipo no válido para este rango. Usa 'nuevo' o 'renovado'" };
    }
  } else if (monto >= 15000000) {
    if (tipo === "nuevo") {
      porcentaje = 0.01;
    } else if (tipo === "renovado") {
      porcentaje = 0.008;
    }else {
      return { error: "Tipo no válido para este rango. Usa 'nuevo', 'renovado'" };
    }
  } else {
    return { error: "El monto debe ser mínimo de 500.000 Gs." };
  }

  const ganancia = monto * porcentaje;
  return {
    ganancia,
    porcentaje: (porcentaje * 100).toFixed(2),
    mensaje: `Te quedás con: ${ganancia.toLocaleString("es-PY")} Gs. (${(porcentaje * 100).toFixed(2)}%)`
  };
}


export default calcularGanancia