from flask import Flask, jsonify, request

app = Flask(__name__)

# Dummy data pengguna
users = [
    { "id": 1, "name": "Alice", "email": "alice@example.com", "role": "customer" },
    { "id": 2, "name": "Bob", "email": "bob@example.com", "role": "seller" },
    { "id": 3, "name": "Charlie", "email": "charlie@example.com", "role": "admin" }
]

# ============================
# LIST USER
# ============================
@app.route('/users', methods=['GET'])
def get_users():
    return jsonify(users), 200

# ============================
# DETAIL USER
# ============================
@app.route('/users/<int:user_id>', methods=['GET'])
def get_user_by_id(user_id):
    for u in users:
        if u["id"] == user_id:
            return jsonify(u), 200
    return jsonify({"message": "User not found"}), 404

# ============================
# TAMBAH USER
# ============================
@app.route('/users', methods=['POST'])
def add_user():
    data = request.get_json()

    new_id = users[-1]["id"] + 1 if users else 1

    new_user = {
        "id": new_id,
        "name": data["name"],
        "email": data["email"],
        "role": data["role"]
    }

    users.append(new_user)
    return jsonify(new_user), 201


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=4000)
