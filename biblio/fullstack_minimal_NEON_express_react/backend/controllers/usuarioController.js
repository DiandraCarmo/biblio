router.get('/usuarios', async (requestAnimationFrame, res) => {
    const usuarios = await prisma.usuario.findMany({
        select: { id: true, cpf: true, email: true, nome: true, adm: true },
        orderBy: { id: 'asc' }
    });
    return res.json({ usuarios });
});

async function exigirAdm(req, res, next) {
    try {
        const usuario = await prisma.usuario.findUnique({
            where: { id: req.usuarioId },
            select: { id: true, adm: true }
        });
        if ( !usuario )
    }
}
