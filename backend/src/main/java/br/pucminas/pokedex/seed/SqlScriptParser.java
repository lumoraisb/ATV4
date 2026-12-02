package br.pucminas.pokedex.seed;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class SqlScriptParser {

    private static final Pattern INSERT = Pattern.compile(
            "INSERT INTO\\s+(\\w+)\\s*\\(([^)]*)\\)\\s*VALUES\\s*(.*?);", Pattern.DOTALL);

    private static final Pattern ROW = Pattern.compile("\\(([^()]*)\\)");

    public static Map<String, List<Map<String, String>>> parse(String sql) {
        Map<String, List<Map<String, String>>> tables = new HashMap<>();
        Matcher insert = INSERT.matcher(sql);

        while (insert.find()) {
            String table = insert.group(1);
            String[] columns = insert.group(2).replace("`", "").split(",");
            List<Map<String, String>> rows = tables.computeIfAbsent(table, t -> new ArrayList<>());

            Matcher row = ROW.matcher(insert.group(3));
            while (row.find()) {
                String[] values = row.group(1).split(",");
                Map<String, String> line = new HashMap<>();
                for (int i = 0; i < columns.length; i++) {
                    String value = values[i].trim();
                    if (value.startsWith("'")) {
                        value = value.substring(1, value.length() - 1).replace("''", "'");
                    }
                    line.put(columns[i].trim(), value);
                }
                rows.add(line);
            }
        }

        return tables;
    }
}
