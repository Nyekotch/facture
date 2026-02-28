import React, { useEffect } from "react";
import styled from "@emotion/styled";
import { NavLink, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import {
  CardContent,
  Grid2 as Grid,
  Link,
  Button as MuiButton,
  Breadcrumbs as MuiBreadcrumbs,
  Card as MuiCard,
  Divider as MuiDivider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography as MuiTypography,
  Chip,
  TableContainer,
  Paper
} from "@mui/material";
import { spacing, display, Box } from "@mui/system";
import { downloadInvoicePDF } from './GenerateInvoicePDFKit';
import { fetchAllOrderLine } from "@/redux/slices/commande";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import useAppDispatch from "@/hooks/useAppDispatch";
import { useTranslation } from "react-i18next";
import useAuth from "@/hooks/useAuth";
import { Email, LocationCity, LocationOn, Person, Print, Public } from "@mui/icons-material";

const Card = styled(MuiCard)`
  ${spacing};

  box-shadow: none;
`;

const Divider = styled(MuiDivider)(spacing);

const Shadow = styled.div`
  box-shadow: ${(props) => props.theme.shadows[1]};
`;

const Breadcrumbs = styled(MuiBreadcrumbs)(spacing);

const Button = styled(MuiButton)(spacing);

const Typography = styled(MuiTypography)(display);

function InvoiceDetails() {
  const dispatch = useAppDispatch();
  const order_lines = useSelector((state: RootState) => state.commande.order_lines || []);
  const order_lines_status = useSelector((state: RootState) => state.commande.status_order_line);
  const order_lines_error = useSelector((state: RootState) => state.commande.error);
  const { facture } = useLocation().state;
  const { t } = useTranslation();
  const { user } = useAuth();

  useEffect(() => {
    if(facture){
      dispatch(fetchAllOrderLine(facture.order_uri));
    }
  }, [dispatch, facture.order_uri]);

  console.log(order_lines);

  const handleSendEmail = () => {
    // Logique pour envoyer la facture par email
    if (facture.client_email) {
      // Implémenter l'envoi d'email ici
      console.log('Envoi de la facture par email à:', facture.client_email);
      alert(`Facture envoyée à ${facture.client_email}`);
    } else {
      alert('Aucune adresse email disponible pour ce client');
    }
  };

  const handlePrintInvoice = async () => {

    const invoiceData = {
      invoiceNumber: facture.invoice_number,
      date: facture.date,
      items: order_lines,
      subtotal: 5000,
      tax: 500,
      total: 5500,
      restaurant: {
        name: "Mon Restaurant",
        address: "123 Rue Principale",
        phone: "+123456789",
        email: "contact@restaurant.com"
      },
      client: {
        code: facture.client_id,
        phone: facture.client_phone,
        email: facture.client_email,
        address: facture.client_address,
        city: facture.client_city,
        country: facture.client_country
      }
    };

    //await downloadInvoicePDF(invoiceData);
  };

  console.log("user information", user)

  return (
    <React.Fragment>
      <Helmet title="Invoice Details" />
      <Typography variant="h3" gutterBottom display="inline">
        {t("invoiceDetails.invoiceNumber")} {facture.invoice_number}
      </Typography>
      <Breadcrumbs aria-label="Breadcrumb" mt={2}>
        <Link component={NavLink} to="/">
          {t("Dashboard")}
        </Link>
        <Link component={NavLink} to="/restaurant/invoices/">
          {t("invoicesTable.title")}
        </Link>
        <Typography>{t("invoiceDetails.title")}</Typography>
      </Breadcrumbs>
      <Divider my={6} />
      <Grid container justifyContent="center">
        <Grid
          size={{
            xs: 12,
            lg: 10,
          }}
        >
          <Shadow>
            {/* En-tête de la facture */}
            <Card sx={{ px: 6, pt: 6, borderBottom: '1px solid', borderColor: 'divider' }}>
              <CardContent>
                <Grid container spacing={4}>
                  {/* Informations de paiement pour les factures payées */}
                  {facture.invoice_status === "Payée" && (
                    <>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="overline" color="text.secondary" sx={{ fontSize: '0.75rem', letterSpacing: 1 }}>
                            {t("invoiceDetails.invoiceNumber")}
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                            #{facture.invoice_number}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ mb: 2, textAlign: { xs: 'left', md: 'right' } }}>
                          <Typography variant="overline" color="text.secondary" sx={{ fontSize: '0.75rem', letterSpacing: 1 }}>
                            {t("invoiceDetails.paymentDate")}
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {new Date(facture.issue_date).toLocaleDateString('fr-FR', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric'
                            })}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid size={12}>
                        <Divider sx={{ my: 2 }} />
                      </Grid>
                    </>
                  )}

                 

                  

                  {/* Informations de commande */}
                  <Grid size={12}>
                    <Box sx={{ mt: 2, p: 2, bgcolor: facture.order_status === "Payée" ? 'success.lighter' : 'info.lighter', borderRadius: 2 }}>
                      <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 4 }}>
                          <Typography variant="overline" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                            {facture.order_status === "Payée" ? t("invoiceDetails.paymentNumber") : t("invoiceDetails.orderNumber")}
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            #{facture.order_number}
                          </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                          <Typography variant="overline" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                            {t("invoiceDetails.orderDate")}
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            {new Date(facture.order_date).toLocaleDateString('fr-FR', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                          <Typography variant="overline" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                            {t("invoiceDetails.status")}
                          </Typography>
                          <Typography>
                            <Chip 
                              label={facture.order_status}
                              color={facture.order_status === "Payée" ? "success" : "info"}
                              size="small"
                              sx={{ fontWeight: 600, mt: 0.5 }}
                            />
                          </Typography>
                          
                        </Grid>
                      </Grid>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Informations client */}
            <Card sx={{ px: 6, py: 4 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'primary.main', mb: 3 }}>
                  Informations Client
                </Typography>
                <Grid container spacing={4}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ mb: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Person sx={{ mr: 1.5, color: 'primary.main', fontSize: 20 }} />
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                          Nom complet
                        </Typography>
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 600, ml: 3.5, color: 'text.primary' }}>
                        {facture.client_name} {facture.client_prenom}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ mb: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Email sx={{ mr: 1.5, color: 'primary.main', fontSize: 20 }} />
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                          Email
                        </Typography>
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 600, ml: 3.5, color: 'text.primary' }}>
                        {facture.client_email || 'Non spécifié'}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ mb: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <LocationOn sx={{ mr: 1.5, color: 'primary.main', fontSize: 20 }} />
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                          Téléphone
                        </Typography>
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 600, ml: 3.5, color: 'text.primary' }}>
                        {facture.client_phone || 'Non spécifié'}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ mb: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <LocationCity sx={{ mr: 1.5, color: 'primary.main', fontSize: 20 }} />
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                          Ville
                        </Typography>
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 600, ml: 3.5, color: 'text.primary' }}>
                        {facture.client_city || 'Non spécifié'}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Public sx={{ mr: 1.5, color: 'primary.main', fontSize: 20 }} />
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                          Adresse complète
                        </Typography>
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 600, ml: 3.5, color: 'text.primary' }}>
                        {facture.client_address || 'Non spécifié'}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Tableau des articles */}
            <Card sx={{ px: 6, py: 4 }}>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#4b0e01' }}>
                      <TableCell sx={{ color: 'white', fontWeight: 600 }}>{t("invoiceDetails.table.lineNumber")}</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 600 }}>Article</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 600 }} align="right">{t("invoiceDetails.table.unitPrice")}</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 600 }} align="right">{t("invoiceDetails.table.quantity")}</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 600 }} align="right">{t("invoiceDetails.table.total")}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {order_lines.map((order_line: any, index: number) => (
                      <TableRow key={index} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                        <TableCell component="th" scope="row" sx={{ fontWeight: 500 }}>
                          {order_line.line_number}
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {order_line.produit_nom}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          {Number(order_line.prix_unitaire).toLocaleString('fr-FR')} FCFA
                        </TableCell>
                        <TableCell align="right">{order_line.quantite_produit}</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 600 }}>
                          {(order_line.prix_unitaire * order_line.quantite_produit).toLocaleString('fr-FR')} FCFA
                        </TableCell>
                      </TableRow>
                    ))}

                    {/* Lignes de totaux */}
                    <TableRow>
                      <TableCell colSpan={3} />
                      <TableCell align="right" sx={{ fontWeight: 500 }}>{t("invoiceDetails.table.subTotal")}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>
                        {Number(facture.total_price).toLocaleString('fr-FR')} FCFA
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell colSpan={3} />
                      <TableCell align="right" sx={{ fontWeight: 500 }}>{t("invoiceDetails.table.deliveryFees")}</TableCell>
                      <TableCell align="right">0 FCFA</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell colSpan={3} />
                      <TableCell align="right" sx={{ fontWeight: 500 }}>{t("invoiceDetails.table.discount")}</TableCell>
                      <TableCell align="right">0 FCFA</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell colSpan={3} />
                      <TableCell 
                        align="right" 
                        sx={{ 
                          bgcolor: '#252524', 
                          color: 'white', 
                          fontWeight: 700, 
                          fontSize: '1rem'
                        }}
                      >
                        {t("invoiceDetails.table.totalTTC")}
                      </TableCell>
                      <TableCell 
                        align="right" 
                        sx={{ 
                          bgcolor: '#252524', 
                          color: 'white', 
                          fontWeight: 700, 
                          fontSize: '1rem'
                        }}
                      >
                        {Number(facture.total_price).toLocaleString('fr-FR')} FCFA
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>

            {/* Pied de page avec note et bouton d'impression */}
            <Card sx={{ px: 6, py: 4, bgcolor: 'grey.50' }}>
              <CardContent>
                <Box sx={{ textAlign: 'center' }}>
                  <Paper 
                    elevation={0} 
                    sx={{ 
                      p: 3, 
                      bgcolor: 'background.paper', 
                      borderRadius: 2,
                      mb: 3,
                      border: '1px dashed',
                      borderColor: 'primary.light'
                    }}
                  >
                    <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                      {t("invoiceDetails.notes.extraNote")}
                    </Typography>
                  </Paper>
                  
                  <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Button 
                      variant="contained" 
                      color="primary" 
                      size="large"
                      onClick={handlePrintInvoice}
                      startIcon={<Print />}
                      sx={{ 
                        px: 6,
                        py: 1.5,
                        borderRadius: 2,
                        fontWeight: 600,
                        boxShadow: 2
                      }}
                    >
                       {t("invoiceDetails.buttons.print")}
                    </Button>
                    
                    <Button 
                      variant="outlined" 
                      color="primary" 
                      size="large"
                      onClick={handleSendEmail}
                      startIcon={<Email />}
                      sx={{ 
                        px: 6,
                        py: 1.5,
                        borderRadius: 2,
                        fontWeight: 600,
                        boxShadow: 2
                      }}
                    >
                       Envoyer par email
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Shadow>
        </Grid>
      </Grid>
    </React.Fragment>
  );
}

export default InvoiceDetails;
