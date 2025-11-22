FROM python:3.11-slim

WORKDIR /app

COPY requirments.txt requirments.txt
RUN pip install --no-cache-dir -r requirments.txt

#copy semua file ke dalam container
COPY . .

#expose port
EXPOSE 5002

#jalankan aplikasi
CMD ["python", "app.py"]