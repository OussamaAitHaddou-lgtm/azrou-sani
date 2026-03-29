<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require "db.php";

try {

    $query = "SELECT * FROM produits ORDER BY id DESC";
    $stmt = $pdo->prepare($query);
    $stmt->execute();

    $produits = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($produits ?: []);

} catch (Exception $e) {
    echo json_encode([]);
}
?>
