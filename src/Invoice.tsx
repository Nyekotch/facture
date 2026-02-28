import React from 'react';
import {
    Box,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Divider,
    Grid,
} from '@mui/material';

const Invoice: React.FC = () => {
    const items = [
        { id: 1, desc: 'Libellé Prestation 1 / ref', unit: '10,00€', qty: 1, total: '10,00€' },
        { id: 2, desc: 'Libellé Prestation 2 / ref', unit: '90,00€', qty: 1, total: '90,00€' },
        { id: 3, desc: 'Libellé Prestation 3 / ref', unit: '40,00€', qty: 2, total: '80,00€' },
        { id: 4, desc: 'Libellé Prestation 4 / ref', unit: '20,00€', qty: 10, total: '200,00€' },
        { id: 5, desc: 'Libellé Prestation 5 / ref', unit: '-', qty: 1, total: 'OFFERT' },
        { id: 6, desc: 'Libellé Prestation 6 / ref', unit: '-', qty: 1, total: 'OFFERT' },
    ];


    return (
        <Paper
            elevation={2}
            sx={{
                width: '200mm',
                minHeight: '297mm',
                margin: '40px auto',
                padding: '30px 40px',
                backgroundColor: '#ffffff',
                position: 'relative',
                overflow: 'hidden',
                fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                '@media print': {
                    width: '210mm',
                    height: '297mm',
                    margin: 0,
                    boxShadow: 'none',
                    padding: '20px 30px',

                },
            }}
        >
            {/* En-tête gris + logo */}
            <Grid container alignItems="center" sx={{ mb: 4, mt: 4 }} >
                <Grid sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="h3" sx={{ color: '#424242', fontWeight: 600, letterSpacing: '-1px', mt: 4, mb: -2, ml: 4 }}>
                        FACTURE
                    </Typography>

                </Grid>


                <Grid sx={{ flex: 1 }} />

                <Grid sx={{ textAlign: 'right' }}>

                    <Typography variant="body2" sx={{ color: '#666', mt: 3, mr: 4, mb: -2, fontFamily: 'monaco' }}>
                        DATE : 30 / 10 / 2035<br />
                        ÉCHÉANCE : 30 / 11 / 2035<br />

                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666', mt: 3, mr: 4, mb: -2, fontFamily: 'monospace', fontWeight: 'bold' }}>
                        FACTURE N° : 01234
                    </Typography>
                </Grid>
            </Grid>


            {/* Ligne séparatrice */}


            <Divider sx={{ borderColor: '#757575', mb: 4, borderWidth: 2 }} />

            {/* Émetteur & Destinataire */}
            <Box sx={{ display: 'flex', gap: 50, mb: 4 }}>
                {/* ÉMETTEUR */}
                <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" sx={{ color: '#616161', fontWeight: 600, letterSpacing: 1, fontSize: 20 }}>
                        ÉMETTEUR
                    </Typography>
                    <Typography sx={{ fontWeight: 600, mt: 1 }}>
                        Tempo
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#555', lineHeight: 1.6 }}>
                        123 Anywhere St.<br />
                        Any City, ST 12345<br />
                        +123-456-7890<br />
                        hello@reallygreatsite.com
                    </Typography>
                </Box>

                {/* DESTINATAIRE */}
                <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" sx={{ color: '#616161', fontWeight: 700, letterSpacing: 1, fontSize: 20 }}>
                        DESTINATAIRE
                    </Typography>
                    <Typography sx={{ fontWeight: 600, mt: 1 }}>
                        Nomade
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#555', lineHeight: 1.6 }}>
                        123 Anywhere St.<br />
                        Any City, ST 12345<br />
                        +123-456-7890<br />
                        hello@reallygreatsite.com
                    </Typography>
                </Box>
            </Box>

            {/* Tableau des prestations */}
            <TableContainer sx={{ mb: 4 }}>
                <Table sx={{ border: '1px solid #e0e0e0' }}>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#616161' }}>
                            <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '2px solid #fff' }}>ID</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '2px solid #fff' }}>
                                Description
                            </TableCell>
                            <TableCell align="right" sx={{ color: '#fff', fontWeight: 700, borderBottom: '2px solid #fff' }}>
                                Prix Unitaire
                            </TableCell>
                            <TableCell align="right" sx={{ color: '#fff', fontWeight: 700, borderBottom: '2px solid #fff' }}>
                                Quantité
                            </TableCell>
                            <TableCell align="right" sx={{ color: '#fff', fontWeight: 700, borderBottom: '2px solid #fff' }}>
                                Total
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {items.map((item, index) => (
                            <TableRow key={index} sx={{ '&:last-child td': { borderBottom: 0 } }}>
                                <TableCell sx={{ fontWeight: 500 }}>{item.id}</TableCell>
                                <TableCell sx={{ fontWeight: 500 }}>{item.desc}</TableCell>
                                <TableCell align="right">{item.unit}</TableCell>
                                <TableCell align="right">{item.qty}</TableCell>
                                <TableCell align="right" sx={{ fontWeight: item.total === 'OFFERT' ? 700 : 600, color: item.total === 'OFFERT' ? '#616161' : 'inherit' }}>
                                    {item.total}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Règlement + Totaux */}


            <Grid container>

                {/* Règlement */}
                <Grid sx={{ ml: 3 }}>
                    <Typography variant="subtitle2" sx={{ color: '#616161', fontWeight: 700, mb: 1, textAlign: 'left' }}>
                        RÈGLEMENT
                    </Typography>
                    <Typography variant='caption' sx={{
                        lineHeight: 1.5,
                        textAlign: 'left',
                       display: 'block'
                    }}>
                        Par virement bancaire :<br />
                        Banque : Warner & Spencer<br />
                        IBAN : 0123 4567 8901<br />
                        BIC : 0123 4567 8901 <br />

                    </Typography>
                </Grid>

                {/* Totaux */}
                <Grid sx={{ width: '280px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', ml: 'auto' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography>TOTAL HT :</Typography>
                        <Typography fontWeight={600}>380,00€</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography>TVA 20% :</Typography>
                        <Typography fontWeight={600}>76,00€</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Typography>REMISE :</Typography>
                        <Typography fontWeight={600}>-</Typography>
                    </Box>

                    <Divider sx={{ borderColor: '#757575', my: 1 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#424242' }}>
                            TOTAL TTC
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#424242' }}>
                            456,00€
                        </Typography>
                    </Box>
                </Grid>
            </Grid>

            {/* Conditions */}

            <Box sx={{ mt: 'auto', pt: 6, display: 'flex', flexDirection: 'column', alignItems: 'left', gap: 2, textAlign: 'left' }}>
                <Typography variant="caption" sx={{ color: '#666', fontSize: '0.75rem' }}>
                    En cas de retard de paiement, une indemnité de 10% par jour de retard ainsi que des frais de recouvrement seront exigibles.
                </Typography>
                <Typography variant="caption" sx={{ color: '#666', display: 'block', mt: 2 }}>
                    Conditions générales de vente consultables sur le site :{' '}
                    <Box component="span" sx={{ color: '#616161', fontWeight: 600 }}>
                        www.reallygreatsite.com
                    </Box>
                </Typography>
            </Box>



            {/* Bande grise du bas */}
            <Box
                sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '18px',
                    backgroundColor: '#616161',
                }}
            />
        </Paper>
    );
};

export default Invoice;
