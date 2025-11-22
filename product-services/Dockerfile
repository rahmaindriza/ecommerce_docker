# Gunakan image Node Js versi 18
FROM node:18-alpine

# Set working directory di dalam container
WORKDIR /app

# Salin file package.json ke dalam container
COPY package.json ./

# Install dependencies
RUN npm install

# Salin semua file ke dalam container
COPY . .

# Expose port 3000 (agar bisa di akses dari luar container)
EXPOSE 3000

# Jalankan aplikasi
CMD ["npm", "start"]