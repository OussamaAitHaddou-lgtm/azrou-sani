<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Allow-Headers: Content-Type");

require "db.php";

$data = json_decode(file_get_contents("php://input"));

try {
    $query = "SELECT * FROM commandes";
    $stmt = $pdo->prepare($query);
    $stmt->execute();

    $produits = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($produits ?: []);

} catch (Exception $e) {
    echo json_encode([]);
}
?>
