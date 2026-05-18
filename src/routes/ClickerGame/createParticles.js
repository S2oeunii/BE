export const createParticles = (setParticles) => {
    const newParticles = Array.from({ length: 30 }).map(() => ({
        x: Math.random() * 500 - 250, // 파티클이 퍼지는 x 위치
        y: Math.random() * 500 - 250, // 파티클이 퍼지는 y 위치
        id: Math.random(),
    }));
    setParticles(newParticles);

    // 1초 후 파티클 제거
    setTimeout(() => {
        setParticles([]);
    }, 3000);
};