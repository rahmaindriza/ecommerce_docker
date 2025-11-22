FROM python:3.11-slim

WORKDIR /app

COPY requirments.txt requirments.txt
RUN pip install --no-cache-dir -r requirments.txt

#copy semua file ke dalam container
COPY . .


EXPOSE 4000

CMD ["python", "app.py"]
