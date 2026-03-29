<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require "db.php"; // connexion PDO

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->email) && !empty($data->mot_de_passe)) {

    $stmt = $pdo->prepare("SELECT * FROM clients WHERE email = ?");
    $stmt->execute([$data->email]);

    $client = $stmt->fetch();

    if ($client && password_verify($data->mot_de_passe, $client["mot_de_passe"])) {

        echo json_encode([
            "status" => "success",
            "message" => "Connexion réussie",
            "client" => [
                "id" => $client["id"],
                "nom" => $client["nom"],
                "email" => $client["email"],
                "role" => $client["role"]
            ]
        ]);

    } else {

        echo json_encode([
            "status" => "error",
            "message" => "Email ou mot de passe incorrect"
        ]);
    }

} else {

    echo json_encode([
        "status" => "error",
        "message" => "Tous les champs sont obligatoires"
    ]);
}
