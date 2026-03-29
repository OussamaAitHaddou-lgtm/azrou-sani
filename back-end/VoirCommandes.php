<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require "db.php";

try {
    $query = "
        SELECT 
            c.id,
            c.quantite,
            c.prix_total,
            c.date_commande,
            p.nom AS produit_nom,
            u.nom AS client_nom
        FROM commandes c
        JOIN produits p ON c.produit_id = p.id
        JOIN clients u ON c.user_id = u.id
        ORDER BY c.date_commande DESC
    ";

    $stmt = $pdo->prepare($query);
    $stmt->execute();
    
    $commandes = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($commandes ?: []);
} catch (Exception $e) {
    echo json_encode([]);
}
