<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require "db.php";

try {

    $query = "SELECT * FROM clients WHERE role = 'user' ORDER BY id DESC";
    $stmt = $pdo->prepare($query);
    $stmt->execute();

    $clients = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($clients ?: []);

} catch (Exception $e) {
    echo json_encode([]);
}
?>
