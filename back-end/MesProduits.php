<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require "db.php"; // اتصال PDO

try {
    $stmt = $pdo->query("SELECT * FROM produits ORDER BY id DESC");
    $produits = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($produits);
} catch (Exception $e) {
    echo json_encode([]);
}
